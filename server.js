const express = require('express');
const cors = require('cors');
const multer = require('multer');
const admin = require('firebase-admin');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Firebase Admin Initialization
// Pehle try karo environment variables se, nahi toh service account file se
let serviceAccount;
try {
    // Agar .env mein private key properly set hai toh
    serviceAccount = {
        projectId: process.env.FIREBASE_PROJECT_ID,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    };
} catch (error) {
    // Nahi toh local file use karo (download from firebase console)
    serviceAccount = require('./serviceAccountKey.json');
}

// Initialize Firebase
if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'tuitionapp-xxxxx.appspot.com'
    });
}

const db = admin.firestore();
const bucket = admin.storage().bucket();

// Multer setup (memory storage for PDFs)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed'), false);
        }
    }
});

// ============= API ROUTES =============

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running!', timestamp: new Date().toISOString() });
});

// 📢 Get all notices
app.get('/api/notices', async (req, res) => {
    try {
        const snapshot = await db.collection('notices')
            .orderBy('createdAt', 'desc')
            .limit(50)
            .get();
        
        const notices = [];
        snapshot.forEach(doc => {
            notices.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        res.json(notices);
    } catch (error) {
        console.error('Error fetching notices:', error);
        res.status(500).json({ error: 'Failed to fetch notices' });
    }
});

// 📝 Add new notice
app.post('/api/notices', async (req, res) => {
    try {
        const { title, content } = req.body;
        
        if (!title || !content) {
            return res.status(400).json({ error: 'Title and content are required' });
        }
        
        const newNotice = {
            title: title.trim(),
            content: content.trim(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        const docRef = await db.collection('notices').add(newNotice);
        
        res.status(201).json({
            success: true,
            id: docRef.id,
            ...newNotice
        });
    } catch (error) {
        console.error('Error adding notice:', error);
        res.status(500).json({ error: 'Failed to add notice' });
    }
});

// 🗑️ Delete notice (optional - teacher ke liye)
app.delete('/api/notices/:id', async (req, res) => {
    try {
        await db.collection('notices').doc(req.params.id).delete();
        res.json({ success: true, message: 'Notice deleted' });
    } catch (error) {
        console.error('Error deleting notice:', error);
        res.status(500).json({ error: 'Failed to delete notice' });
    }
});

// 📄 Upload PDF
app.post('/api/upload-pdf', upload.single('pdf'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        
        // Generate unique filename
        const timestamp = Date.now();
        const originalName = req.file.originalname;
        const fileName = `pdfs/${timestamp}_${originalName.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
        
        const file = bucket.file(fileName);
        
        // Upload file to Firebase Storage
        await file.save(req.file.buffer, {
            metadata: {
                contentType: 'application/pdf',
                metadata: {
                    originalName: originalName,
                    uploadedAt: new Date().toISOString()
                }
            }
        });
        
        // Make file publicly accessible
        await file.makePublic();
        
        // Get public URL
        const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;
        
        // Save metadata to Firestore
        const pdfData = {
            name: originalName,
            url: publicUrl,
            filePath: fileName,
            size: req.file.size,
            uploadedAt: new Date().toISOString()
        };
        
        const docRef = await db.collection('pdfs').add(pdfData);
        
        res.status(201).json({
            success: true,
            id: docRef.id,
            ...pdfData
        });
        
    } catch (error) {
        console.error('Error uploading PDF:', error);
        res.status(500).json({ error: 'Failed to upload PDF: ' + error.message });
    }
});

// 📚 Get all PDFs
app.get('/api/pdfs', async (req, res) => {
    try {
        const snapshot = await db.collection('pdfs')
            .orderBy('uploadedAt', 'desc')
            .limit(100)
            .get();
        
        const pdfs = [];
        snapshot.forEach(doc => {
            pdfs.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        res.json(pdfs);
    } catch (error) {
        console.error('Error fetching PDFs:', error);
        res.status(500).json({ error: 'Failed to fetch PDFs' });
    }
});

// 🗑️ Delete PDF (optional)
app.delete('/api/pdfs/:id', async (req, res) => {
    try {
        const pdfDoc = await db.collection('pdfs').doc(req.params.id).get();
        
        if (!pdfDoc.exists) {
            return res.status(404).json({ error: 'PDF not found' });
        }
        
        const pdfData = pdfDoc.data();
        
        // Delete from Storage
        if (pdfData.filePath) {
            await bucket.file(pdfData.filePath).delete();
        }
        
        // Delete from Firestore
        await db.collection('pdfs').doc(req.params.id).delete();
        
        res.json({ success: true, message: 'PDF deleted' });
    } catch (error) {
        console.error('Error deleting PDF:', error);
        res.status(500).json({ error: 'Failed to delete PDF' });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    
    if (err instanceof multer.MulterError) {
        if (err.code === 'FILE_TOO_LARGE') {
            return res.status(400).json({ error: 'File too large. Max size is 5MB' });
        }
    }
    
    res.status(500).json({ error: err.message || 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
    console.log(`📢 API endpoint: http://localhost:${PORT}/api/notices`);
    console.log(`📄 PDF endpoint: http://localhost:${PORT}/api/pdfs`);
});