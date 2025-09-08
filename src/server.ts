import express from 'express';
import multer from 'multer';
import { execFile } from 'child_process';
import path from 'path';
import fs from 'fs';
import cors from 'cors';
import { METHODS } from 'http';

// tipos de mimes permitidos
const allowedMimeTypes = [
    'application/pdf',
    'image/jpeg',
    'image/jpg',
    'image/png',
];

const allowedExtensions = [
    '.pdf',
    '.jpg',
    '.jpeg',
    '.png'
];

export const app = express();
const upload = multer({ 
    dest: 'uploads/', // diretório de destino para uploads
    limits: { 
        fileSize: 5 * 1024 * 1024 // 5 MB limite max
    },
    fileFilter: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const isExtValid = allowedExtensions.includes(ext);
        const isMimeValid = allowedMimeTypes.includes(file.mimetype);
        if (isExtValid && isMimeValid) {
            cb(null, true);
        } else {
            cb(new Error('Tipo de arquivo invalido. Apenas arquivos PDF, JPG/JPEG e PNG são permitidos.'));
        }
    }
 });
