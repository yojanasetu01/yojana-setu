import { Router } from 'express';
import multer from 'multer';
import { optionalAuth, requireAdmin, requireAuth } from '../middleware/auth.js';
import { sensitiveLimiter } from '../middleware/rateLimit.js';
import * as schemesCtrl from '../controllers/schemesController.js';
import * as eligCtrl from '../controllers/eligibilityController.js';
import * as familyCtrl from '../controllers/familyController.js';
import * as docsCtrl from '../controllers/documentsController.js';
import * as chatCtrl from '../controllers/chatbotController.js';
import * as profileCtrl from '../controllers/profileController.js';
import * as adminCtrl from '../controllers/adminController.js';
import * as notificationsCtrl from '../controllers/notificationsController.js';

const router = Router();

const ALLOWED_MIMES = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/jpg']);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_MIMES.has(file.mimetype)) return cb(null, true);
    return cb(new Error('Unsupported file type. Only PDF, JPG, JPEG, and PNG are allowed.'));
  }
});

// Public / Optional-Auth Scheme Routes
router.get('/schemes', optionalAuth, schemesCtrl.listSchemes);
router.get('/schemes/:id', optionalAuth, schemesCtrl.getSchemeDetail);
router.post('/schemes/compare', optionalAuth, schemesCtrl.compareSchemes);
router.post('/schemes/report', requireAuth, sensitiveLimiter, schemesCtrl.submitFeedbackReport);

// Eligibility & ML Ranking
router.post('/eligibility/evaluate', requireAuth, eligCtrl.runEligibilityAnalysis);
router.get('/eligibility/history', requireAuth, eligCtrl.getEligibilityHistory);
router.get('/ml/metrics', eligCtrl.getMlMetrics);

// Family Welfare
router.get('/family', requireAuth, familyCtrl.listFamilyMembers);
router.post('/family', requireAuth, familyCtrl.createFamilyMember);
router.put('/family/:id', requireAuth, familyCtrl.updateFamilyMember);
router.delete('/family/:id', requireAuth, familyCtrl.deleteFamilyMember);

// Documents & OCR Verification
router.get('/documents', requireAuth, docsCtrl.listDocuments);
router.post('/documents/upload', requireAuth, sensitiveLimiter, upload.single('file'), docsCtrl.uploadAndProcessDocument);
router.get('/documents/:id/preview', requireAuth, docsCtrl.getDocumentSignedUrl);
router.delete('/documents/:id', requireAuth, docsCtrl.deleteDocument);
router.get('/documents/checklist/:schemeId', requireAuth, docsCtrl.getSchemeDocumentChecklist);
router.get('/documents/checklist/:schemeId/pdf', requireAuth, docsCtrl.downloadChecklistPdf);

// Multilingual RAG Chatbot
router.get('/chatbot/conversations', requireAuth, chatCtrl.listConversations);
router.get('/chatbot/conversations/:conversationId', requireAuth, chatCtrl.getConversationMessages);
router.post('/chatbot/ask', requireAuth, sensitiveLimiter, chatCtrl.askChatbot);
router.delete('/chatbot/conversations/:conversationId', requireAuth, chatCtrl.deleteConversation);

// Profile, Settings, Privacy, Saved Schemes
router.get('/profile', requireAuth, profileCtrl.getProfile);
router.put('/profile', requireAuth, profileCtrl.updateProfile);
router.post('/profile/consents', requireAuth, profileCtrl.updateConsents);
router.get('/profile/export', requireAuth, sensitiveLimiter, profileCtrl.exportPersonalData);
router.post('/profile/delete-request', requireAuth, sensitiveLimiter, profileCtrl.requestAccountDeletion);
router.get('/saved-schemes', requireAuth, profileCtrl.listSavedSchemes);
router.post('/saved-schemes/toggle', requireAuth, profileCtrl.toggleSavedScheme);

// Push notifications
router.post('/notifications/devices', requireAuth, notificationsCtrl.registerPushDevice);
router.delete('/notifications/devices', requireAuth, notificationsCtrl.removePushDevice);
router.post('/notifications/test', requireAuth, notificationsCtrl.sendTestNotification);

// Admin Dashboard (Server-side role verified)
router.get('/admin/analytics', requireAuth, requireAdmin, adminCtrl.getAdminAnalytics);
router.get('/admin/schemes', requireAuth, requireAdmin, adminCtrl.adminListSchemes);
router.post('/admin/schemes', requireAuth, requireAdmin, adminCtrl.adminCreateScheme);
router.put('/admin/schemes/:id', requireAuth, requireAdmin, adminCtrl.adminUpdateScheme);
router.delete('/admin/schemes/:id', requireAuth, requireAdmin, adminCtrl.adminDeleteScheme);
router.get('/admin/audit', requireAuth, requireAdmin, adminCtrl.adminGetAuditAndHistory);
router.put('/admin/reports/:id', requireAuth, requireAdmin, adminCtrl.adminResolveFeedback);

export default router;
