const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// PR Creation AI endpoints
router.post('/suggestions/pr-header', aiController.getPRHeaderSuggestions);
router.post('/suggestions/line-items', aiController.getLineItemSuggestions);
router.post('/suggestions/vendors', aiController.getVendorSuggestions);

// PR Listing AI endpoints
router.post('/group-prs', aiController.groupPRs);
router.post('/bulk-actions/simulate', aiController.simulateBulkActions);

// Buyer AI endpoints
router.post('/club-prs', aiController.clubPRs);
router.post('/simulate-scenarios', aiController.simulateScenarios);

// Approver AI endpoints
router.get('/approval-priority', aiController.getApprovalPriority);
router.post('/bulk-approve/simulate', aiController.simulateBulkApprove);

module.exports = router;