import axios from 'axios';
import { fetchAllSchemesFromDb } from '../services/schemeDataService.js';
import { calculateAgeFromDob } from '../services/eligibilityEngine.js';

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export async function listConversations(req, res) {
  try {
    const { data, error } = await req.supabase
      .from('chatbot_conversations')
      .select('*')
      .eq('user_id', req.user.id)
      .order('updated_at', { ascending: false });
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ conversations: data || [] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getConversationMessages(req, res) {
  try {
    const { conversationId } = req.params;
    const { data, error } = await req.supabase
      .from('chatbot_messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: true });
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ messages: data || [] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function askChatbot(req, res) {
  try {
    const { conversation_id = null, message, preferred_lang = 'en' } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message text is required.' });
    }

    let convId = conversation_id;
    if (!convId) {
      const { data: conv, error: cErr } = await req.supabase
        .from('chatbot_conversations')
        .insert({
          user_id: req.user.id,
          title: message.trim().slice(0, 60),
          language: preferred_lang
        })
        .select()
        .single();
      if (cErr) return res.status(400).json({ error: cErr.message });
      convId = conv.id;
    }

    // Store user message (never expose sensitive IDs)
    await req.supabase.from('chatbot_messages').insert({
      conversation_id: convId,
      user_id: req.user.id,
      sender: 'user',
      message_text: message.trim(),
      language: preferred_lang
    });

    // Fetch live verified schemes from Supabase as RAG knowledge base
    let liveSchemes = [];
    try {
      const dbSchemes = await fetchAllSchemesFromDb();
      liveSchemes = dbSchemes.map((s) => {
        const translations = {};
        for (const tr of s.scheme_translations || []) {
          translations[tr.language] = tr;
        }
        return {
          ...s,
          translations,
          required_documents: s.scheme_required_documents || []
        };
      });
    } catch {
      liveSchemes = [];
    }

    const sanitizedProfile = {
      age: calculateAgeFromDob(req.profile?.date_of_birth),
      gender: req.profile?.gender || null,
      annual_family_income: req.profile?.annual_family_income ?? null,
      occupation: req.profile?.occupation || null,
      state: req.profile?.state || 'Maharashtra',
      caste_category: req.profile?.caste_category || null
    };

    const ragRes = await axios.post(
      `${ML_SERVICE_URL}/chatbot/ask`,
      {
        query: message.trim(),
        user_profile: sanitizedProfile,
        preferred_lang,
        schemes: liveSchemes.length > 0 ? liveSchemes : null
      },
      { timeout: 10000 }
    );

    const botData = ragRes.data;

    const { data: botMsg } = await req.supabase
      .from('chatbot_messages')
      .insert({
        conversation_id: convId,
        user_id: req.user.id,
        sender: 'bot',
        message_text: botData.reply,
        language: botData.language,
        sources: botData.sources || []
      })
      .select()
      .single();

    await req.supabase
      .from('chatbot_conversations')
      .update({ updated_at: new Date().toISOString(), language: botData.language })
      .eq('id', convId);

    return res.json({
      conversation_id: convId,
      bot_message: botMsg,
      ...botData
    });
  } catch (err) {
    return res.status(500).json({ error: `Chatbot error: ${err.message}` });
  }
}

export async function deleteConversation(req, res) {
  try {
    const { conversationId } = req.params;
    const { error } = await req.supabase
      .from('chatbot_conversations')
      .delete()
      .eq('id', conversationId)
      .eq('user_id', req.user.id);
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ deleted: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
