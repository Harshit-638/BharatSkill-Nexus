import { Request, Response } from 'express';
import { 
  readServices, 
  getServiceById, 
  generatePremiumResult 
} from '../services/paymentService.js';
import { getUserById, UserProfile } from '../services/userService.js';

/**
 * Handle GET /api/payments/services
 */
export const getAvailableServices = (_req: Request, res: Response): void => {
  try {
    const services = readServices();
    res.status(200).json({
      status: 'success',
      count: services.length,
      data: services
    });
  } catch (error: any) {
    console.error('Error in getAvailableServices:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to fetch services catalog'
    });
  }
};

/**
 * Handle POST /api/payments/process
 * Note: Payment processing is disabled in the BharatSkill Nexus College Mini-Project Edition.
 */
export const processPaymentTransaction = (req: Request, res: Response): void => {
  const { serviceId, userId, profile } = req.body || {};

  if (!serviceId) {
    res.status(400).json({
      status: 'error',
      message: 'serviceId is required'
    });
    return;
  }

  const service = getServiceById(serviceId);
  if (!service) {
    res.status(404).json({
      status: 'error',
      message: 'Requested agent service not found'
    });
    return;
  }

  let userProfile: UserProfile | undefined = profile;
  if (!userProfile && userId) {
    userProfile = getUserById(userId) || undefined;
  }

  const result = generatePremiumResult(serviceId, userProfile);

  res.status(200).json({
    status: 'success',
    paymentsEnabled: false,
    message: 'Payments are disabled in the BharatSkill Nexus College Mini-Project Edition. Unlocked diagnostic report generated directly for evaluation.',
    data: result,
    result
  });
};

/**
 * Handle GET /api/payments/result/:serviceId
 */
export const getPremiumServiceResult = (req: Request, res: Response): void => {
  try {
    const serviceIdParam = req.params?.serviceId;
    const serviceId = typeof serviceIdParam === 'string' ? serviceIdParam : undefined;

    if (!serviceId) {
      res.status(400).json({
        status: 'error',
        message: 'serviceId is required'
      });
      return;
    }

    const result = generatePremiumResult(serviceId);

    res.status(200).json({
      status: 'success',
      data: result
    });
  } catch (error: any) {
    console.error('Error in getPremiumServiceResult:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to fetch premium result'
    });
  }
};
