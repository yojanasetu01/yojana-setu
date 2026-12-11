-- ==============================================================================
-- YOJANA SETU - ROW LEVEL SECURITY (RLS) & STORAGE POLICIES (Migration 002)
-- ==============================================================================

-- Helper function to check admin role without recursion
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Enable RLS on ALL 22 tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_eligibility_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_benefits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_required_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_verification_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.document_extracted_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.document_verification_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.eligibility_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_comparisons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_consents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.search_history ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- PUBLIC SCHEME READ POLICIES (Authenticated or Anonymous can read schemes)
-- Only admins can insert/update/delete schemes & related metadata
-- ==============================================================================
CREATE POLICY "Public read schemes" ON public.schemes FOR SELECT USING (true);
CREATE POLICY "Admin write schemes" ON public.schemes FOR ALL USING (public.is_admin());

CREATE POLICY "Public read translations" ON public.scheme_translations FOR SELECT USING (true);
CREATE POLICY "Admin write translations" ON public.scheme_translations FOR ALL USING (public.is_admin());

CREATE POLICY "Public read rules" ON public.scheme_eligibility_rules FOR SELECT USING (true);
CREATE POLICY "Admin write rules" ON public.scheme_eligibility_rules FOR ALL USING (public.is_admin());

CREATE POLICY "Public read benefits" ON public.scheme_benefits FOR SELECT USING (true);
CREATE POLICY "Admin write benefits" ON public.scheme_benefits FOR ALL USING (public.is_admin());

CREATE POLICY "Public read req docs" ON public.scheme_required_documents FOR SELECT USING (true);
CREATE POLICY "Admin write req docs" ON public.scheme_required_documents FOR ALL USING (public.is_admin());

CREATE POLICY "Public read sources" ON public.scheme_sources FOR SELECT USING (true);
CREATE POLICY "Admin write sources" ON public.scheme_sources FOR ALL USING (public.is_admin());

CREATE POLICY "Public read verification history" ON public.scheme_verification_history FOR SELECT USING (true);
CREATE POLICY "Admin write verification history" ON public.scheme_verification_history FOR ALL USING (public.is_admin());

-- ==============================================================================
-- PRIVATE USER DATA POLICIES (Strict user isolation: auth.uid() = user_id)
-- ==============================================================================

-- Profiles
CREATE POLICY "Users view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "Users update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Family Members
CREATE POLICY "Users manage own family" ON public.family_members
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- User Documents
CREATE POLICY "Users manage own documents" ON public.user_documents
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Document Extracted Data (via parent user_documents ownership)
CREATE POLICY "Users view own extracted data" ON public.document_extracted_data
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.user_documents d
            WHERE d.id = document_id AND d.user_id = auth.uid()
        )
    );

-- Document Verification Results
CREATE POLICY "Users view own doc verification" ON public.document_verification_results
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.user_documents d
            WHERE d.id = document_id AND d.user_id = auth.uid()
        )
    );

-- Eligibility Results
CREATE POLICY "Users manage own eligibility" ON public.eligibility_results
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Scheme Recommendations
CREATE POLICY "Users manage own recommendations" ON public.scheme_recommendations
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Saved Schemes
CREATE POLICY "Users manage own saved schemes" ON public.saved_schemes
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Scheme Comparisons
CREATE POLICY "Users manage own comparisons" ON public.scheme_comparisons
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Chatbot Conversations & Messages
CREATE POLICY "Users manage own conversations" ON public.chatbot_conversations
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage own messages" ON public.chatbot_messages
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- User Consents
CREATE POLICY "Users manage own consents" ON public.user_consents
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Search History
CREATE POLICY "Users manage own search history" ON public.search_history
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Feedback Reports
CREATE POLICY "Users insert and view own feedback" ON public.feedback_reports
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "Users create feedback" ON public.feedback_reports
    FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins update feedback" ON public.feedback_reports
    FOR UPDATE USING (public.is_admin());

-- Admin Audit Logs
CREATE POLICY "Admins only audit logs" ON public.admin_audit_logs
    FOR ALL USING (public.is_admin());

-- ==============================================================================
-- SUPABASE STORAGE BUCKETS & POLICIES
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
    ('avatars', 'avatars', true, 2097152, ARRAY['image/jpeg', 'image/png', 'image/webp']),
    ('documents', 'documents', false, 5242880, ARRAY['application/pdf', 'image/jpeg', 'image/png'])
ON CONFLICT (id) DO NOTHING;

-- Avatars bucket policies (user folder = auth.uid())
CREATE POLICY "Avatar images are publicly readable" ON storage.objects
    FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY "Users can upload own avatar" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can update own avatar" ON storage.objects
    FOR UPDATE USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can delete own avatar" ON storage.objects
    FOR DELETE USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Documents bucket policies (STRICTLY PRIVATE per user)
CREATE POLICY "Users read own private documents" ON storage.objects
    FOR SELECT USING (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users upload own private documents" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users delete own private documents" ON storage.objects
    FOR DELETE USING (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);
