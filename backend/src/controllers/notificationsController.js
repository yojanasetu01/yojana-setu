import { getFirebaseMessaging } from '../config/firebase.js';

export async function registerPushDevice(req, res) {
  const { token, platform } = req.body;
  if (!token || !['android', 'web'].includes(platform)) {
    return res.status(400).json({ error: 'Valid token and platform are required.' });
  }

  const { error } = await req.supabase
    .from('push_devices')
    .upsert(
      {
        user_id: req.user.id,
        token,
        platform,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'user_id,token' }
    );

  if (error) return res.status(400).json({ error: error.message });
  return res.json({ registered: true });
}

export async function removePushDevice(req, res) {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: 'Token is required.' });

  const { error } = await req.supabase
    .from('push_devices')
    .delete()
    .eq('user_id', req.user.id)
    .eq('token', token);

  if (error) return res.status(400).json({ error: error.message });
  return res.json({ removed: true });
}

export async function sendTestNotification(req, res) {
  const messaging = getFirebaseMessaging();
  if (!messaging) {
    return res.status(503).json({ error: 'Push notifications are not configured on the server.' });
  }

  const { data: devices, error } = await req.supabase
    .from('push_devices')
    .select('token')
    .eq('user_id', req.user.id);

  if (error) return res.status(400).json({ error: error.message });
  if (!devices?.length) {
    return res.status(400).json({ error: 'Allow notifications first, then try again.' });
  }

  const tokens = devices.map((device) => device.token);
  const response = await messaging.sendEachForMulticast({
    tokens,
    notification: {
      title: 'Yojana Setu',
      body: 'Notifications are enabled successfully!'
    },
    data: {
      url: '/profile?tab=settings'
    }
  });

  const invalidTokens = response.responses
    .map((item, index) => item.success ? null : tokens[index])
    .filter(Boolean);

  if (invalidTokens.length) {
    await req.supabase.from('push_devices').delete().in('token', invalidTokens);
  }

  return res.json({
    sent: response.successCount,
    failed: response.failureCount
  });
}
