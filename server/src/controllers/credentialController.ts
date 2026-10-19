import { Request, Response } from 'express';
import { 
  getCredentials, 
  getCredentialById, 
  createCredential, 
  updateCredential, 
  deleteCredential, 
  toggleCredentialFeatured,
  CreateCredentialInput 
} from '../services/credentialService.js';

/**
 * Handle GET /api/credentials
 */
export const getAllCredentials = (req: Request, res: Response): void => {
  try {
    const { userId, category, issuer, featured, search } = req.query;

    const filters = {
      userId: typeof userId === 'string' ? userId : undefined,
      category: typeof category === 'string' ? category : undefined,
      issuer: typeof issuer === 'string' ? issuer : undefined,
      featured: featured === 'true' ? true : featured === 'false' ? false : undefined,
      search: typeof search === 'string' ? search : undefined,
    };

    const credentials = getCredentials(filters);

    res.status(200).json({
      status: 'success',
      count: credentials.length,
      data: credentials
    });
  } catch (error: any) {
    console.error('Error fetching credentials:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to fetch credentials'
    });
  }
};

/**
 * Handle GET /api/credentials/:id
 */
export const getSingleCredential = (req: Request, res: Response): void => {
  try {
    const idParam = req.params?.id;
    const id = typeof idParam === 'string' ? idParam : undefined;

    if (!id) {
      res.status(400).json({
        status: 'error',
        message: 'Credential ID is required'
      });
      return;
    }

    const credential = getCredentialById(id);
    if (!credential) {
      res.status(404).json({
        status: 'error',
        message: 'Credential not found'
      });
      return;
    }

    res.status(200).json({
      status: 'success',
      data: credential
    });
  } catch (error: any) {
    console.error('Error fetching credential:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to fetch credential'
    });
  }
};

function isValidHttpUrl(stringUrl: string): boolean {
  try {
    const url = new URL(stringUrl);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (_) {
    return false;
  }
}

function isValidDate(dateStr: string): boolean {
  const parsed = Date.parse(dateStr);
  return !isNaN(parsed);
}

/**
 * Handle POST /api/credentials
 */
export const createCertificateCredential = (req: Request, res: Response): void => {
  try {
    const { 
      userId, 
      title, 
      issuer, 
      category, 
      courseName, 
      issueDate, 
      expiryDate, 
      skills, 
      credentialUrl, 
      credentialId, 
      description, 
      featured, 
      isFeatured,
      verificationStatus,
      evidenceType 
    } = req.body || {};

    if (!title || !String(title).trim()) {
      res.status(400).json({
        status: 'error',
        message: 'Title is required.'
      });
      return;
    }

    if (!issuer || !String(issuer).trim()) {
      res.status(400).json({
        status: 'error',
        message: 'Issuer is required.'
      });
      return;
    }

    if (!credentialUrl || !String(credentialUrl).trim()) {
      res.status(400).json({
        status: 'error',
        message: 'Credential URL is required.'
      });
      return;
    }

    if (!isValidHttpUrl(String(credentialUrl).trim())) {
      res.status(400).json({
        status: 'error',
        message: 'Credential URL must be a valid http or https URL.'
      });
      return;
    }

    const resolvedIssueDate = issueDate ? String(issueDate).trim() : new Date().toISOString().split('T')[0];
    if (issueDate && !isValidDate(resolvedIssueDate)) {
      res.status(400).json({
        status: 'error',
        message: 'Invalid issue date format.'
      });
      return;
    }

    if (expiryDate && String(expiryDate).trim()) {
      const expStr = String(expiryDate).trim();
      if (!isValidDate(expStr)) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid expiry date format.'
        });
        return;
      }
      if (Date.parse(expStr) < Date.parse(resolvedIssueDate)) {
        res.status(400).json({
          status: 'error',
          message: 'Expiry date cannot be earlier than issue date.'
        });
        return;
      }
    }

    const isFeaturedResolved = featured !== undefined ? Boolean(featured) : (isFeatured !== undefined ? Boolean(isFeatured) : false);

    // Truth-in-verification enforcement:
    // URL reachability alone does not establish authenticity.
    let resolvedVerificationStatus = verificationStatus || 'unverified';
    if (resolvedVerificationStatus === 'verified') {
      const hasCredentialId = Boolean(credentialId && String(credentialId).trim());
      const hasVerifiableEvidenceType = evidenceType === 'digital_record' || evidenceType === 'open_badge';
      if (!hasCredentialId && !hasVerifiableEvidenceType) {
        resolvedVerificationStatus = 'unverified';
      }
    }

    const input: CreateCredentialInput = {
      userId: userId || 'bsn_demo_student_01',
      title: String(title).trim(),
      issuer: String(issuer).trim(),
      category: category || 'course_certificate',
      courseName: courseName ? String(courseName).trim() : undefined,
      issueDate: resolvedIssueDate,
      expiryDate: expiryDate ? String(expiryDate).trim() : null,
      skills: Array.isArray(skills) ? skills.map(s => String(s).trim()).filter(Boolean) : [],
      credentialUrl: String(credentialUrl).trim(),
      credentialId: credentialId ? String(credentialId).trim() : null,
      description: description ? String(description).trim() : undefined,
      featured: isFeaturedResolved,
      verificationStatus: resolvedVerificationStatus,
      evidenceType: evidenceType || 'manual_url'
    };

    const newCredential = createCredential(input);
    const enriched = {
      ...newCredential,
      isFeatured: newCredential.featured
    };

    res.status(201).json({
      status: 'success',
      message: 'Certificate credential saved to vault successfully',
      data: enriched
    });
  } catch (error: any) {
    console.error('Error creating credential:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to create certificate credential'
    });
  }
};

/**
 * Handle PUT /api/credentials/:id
 */
export const updateCertificateCredential = (req: Request, res: Response): void => {
  try {
    const idParam = req.params?.id;
    const id = typeof idParam === 'string' ? idParam : undefined;

    if (!id) {
      res.status(400).json({
        status: 'error',
        message: 'Credential ID is required'
      });
      return;
    }

    const existingCred = getCredentialById(id);
    if (!existingCred) {
      res.status(404).json({
        status: 'error',
        message: 'Credential not found'
      });
      return;
    }

    const { title, issuer, credentialUrl, issueDate, expiryDate, featured, isFeatured } = req.body || {};

    if (title !== undefined && !String(title).trim()) {
      res.status(400).json({
        status: 'error',
        message: 'Title cannot be empty.'
      });
      return;
    }

    if (issuer !== undefined && !String(issuer).trim()) {
      res.status(400).json({
        status: 'error',
        message: 'Issuer cannot be empty.'
      });
      return;
    }

    if (credentialUrl !== undefined) {
      if (!String(credentialUrl).trim()) {
        res.status(400).json({
          status: 'error',
          message: 'Credential URL cannot be empty.'
        });
        return;
      }
      if (!isValidHttpUrl(String(credentialUrl).trim())) {
        res.status(400).json({
          status: 'error',
          message: 'Credential URL must be a valid http or https URL.'
        });
        return;
      }
    }

    const resolvedIssueDate = issueDate !== undefined ? String(issueDate).trim() : existingCred.issueDate;
    if (issueDate !== undefined && !isValidDate(resolvedIssueDate)) {
      res.status(400).json({
        status: 'error',
        message: 'Invalid issue date format.'
      });
      return;
    }

    const resolvedExpiryDate = expiryDate !== undefined ? (expiryDate ? String(expiryDate).trim() : null) : existingCred.expiryDate;
    if (resolvedExpiryDate) {
      if (!isValidDate(resolvedExpiryDate)) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid expiry date format.'
        });
        return;
      }
      if (Date.parse(resolvedExpiryDate) < Date.parse(resolvedIssueDate)) {
        res.status(400).json({
          status: 'error',
          message: 'Expiry date cannot be earlier than issue date.'
        });
        return;
      }
    }

    const updates = { ...req.body };
    if (updates.featured === undefined && updates.isFeatured !== undefined) {
      updates.featured = Boolean(updates.isFeatured);
    }

    const updated = updateCredential(id, updates);
    if (!updated) {
      res.status(404).json({
        status: 'error',
        message: 'Credential not found'
      });
      return;
    }

    const enriched = {
      ...updated,
      isFeatured: updated.featured
    };

    res.status(200).json({
      status: 'success',
      message: 'Credential updated successfully',
      data: enriched
    });
  } catch (error: any) {
    console.error('Error updating credential:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to update credential'
    });
  }
};

/**
 * Handle DELETE /api/credentials/:id
 */
export const deleteCertificateCredential = (req: Request, res: Response): void => {
  try {
    const idParam = req.params?.id;
    const id = typeof idParam === 'string' ? idParam : undefined;

    if (!id) {
      res.status(400).json({
        status: 'error',
        message: 'Credential ID is required'
      });
      return;
    }

    const success = deleteCredential(id);
    if (!success) {
      res.status(404).json({
        status: 'error',
        message: 'Credential not found or already deleted'
      });
      return;
    }

    res.status(200).json({
      status: 'success',
      message: 'Credential removed from vault'
    });
  } catch (error: any) {
    console.error('Error deleting credential:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to delete credential'
    });
  }
};

/**
 * Handle PATCH /api/credentials/:id/featured
 */
export const toggleFeaturedCertificate = (req: Request, res: Response): void => {
  try {
    const idParam = req.params?.id;
    const id = typeof idParam === 'string' ? idParam : undefined;

    if (!id) {
      res.status(400).json({
        status: 'error',
        message: 'Credential ID is required'
      });
      return;
    }

    const explicitFeatured = req.body?.featured !== undefined 
      ? Boolean(req.body.featured) 
      : (req.body?.isFeatured !== undefined ? Boolean(req.body.isFeatured) : undefined);

    const credential = toggleCredentialFeatured(id, explicitFeatured);
    if (!credential) {
      res.status(404).json({
        status: 'error',
        message: 'Credential not found'
      });
      return;
    }

    const enriched = {
      ...credential,
      isFeatured: credential.featured
    };

    res.status(200).json({
      status: 'success',
      message: credential.featured ? 'Credential showcased on profile' : 'Credential removed from showcase',
      data: enriched
    });
  } catch (error: any) {
    console.error('Error toggling featured status:', error);
    res.status(500).json({
      status: 'error',
      message: error?.message || 'Failed to toggle featured status'
    });
  }
};
