import { Router } from 'express';
import { 
  getAllCredentials, 
  getSingleCredential, 
  createCertificateCredential, 
  updateCertificateCredential, 
  deleteCertificateCredential, 
  toggleFeaturedCertificate 
} from '../controllers/credentialController.js';

const router = Router();

router.get('/', getAllCredentials);
router.post('/', createCertificateCredential);
router.get('/:id', getSingleCredential);
router.put('/:id', updateCertificateCredential);
router.delete('/:id', deleteCertificateCredential);
router.patch('/:id/featured', toggleFeaturedCertificate);

export default router;
