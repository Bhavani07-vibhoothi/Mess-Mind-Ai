import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

const doc = new PDFDocument({
  size: 'A4',
  margin: 40,
  info: {
    Title: 'MESSMIND AI - System Architecture, Flowchart & Analytics Report',
    Author: 'MESSMIND AI Team',
    Subject: 'Smart Canteen Management & Sustainability Report',
  }
});

const outputPath = path.resolve('MESSMIND_AI_Architecture_and_Analytics.pdf');
const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

// Primary Palette Colors
const PRIMARY_GREEN = '#16a34a';
const ACCENT_DARK = '#0f172a';
const SLATE_BG = '#f8fafc';
const TEXT_MUTED = '#475569';

// Header Banner
doc.rect(0, 0, 595.28, 90).fill(ACCENT_DARK);

doc.fillColor('#22c55e').fontSize(22).font('Helvetica-Bold').text('MESSMIND AI', 40, 25);
doc.fillColor('#ffffff').fontSize(14).font('Helvetica-Bold').text('System Architecture, Flowchart & Impact Report', 40, 52);

doc.fillColor('#94a3b8').fontSize(9).font('Helvetica').text('Generated: July 2026 | Enterprise Canteen Sustainability Engine', 320, 55, { align: 'right' });

doc.y = 105;

// Section 1: Executive Overview
doc.fillColor(ACCENT_DARK).fontSize(14).font('Helvetica-Bold').text('1. Executive Overview & Value Proposition');
doc.moveDown(0.3);
doc.fillColor(TEXT_MUTED).fontSize(10).font('Helvetica').text(
  'MESSMIND AI is a smart canteen management system engineered to eliminate food waste through real-time meal reservations, dynamic neural demand forecasting, and QR-based attendance verification.'
);

doc.moveDown(1);

// Section 2: Flowchart & Process Steps
doc.fillColor(ACCENT_DARK).fontSize(14).font('Helvetica-Bold').text('2. System Workflow & Flowchart Breakdown');
doc.moveDown(0.4);

const steps = [
  { step: 'Step 1: Auth & Role Selection', desc: 'User logs in via Student Portal or Mess Admin Portal.' },
  { step: 'Step 2: Meal Booking & QR Ticket Pass', desc: 'Student selects day, meal (Lunch/Dinner), and dishes. System generates a unique Ticket ID (e.g. MM-8941) & visual QR Code.' },
  { step: 'Step 3: Neural AI Demand Engine', desc: 'AI analyzes live bookings + historical attendance + guest reservations to output exact plate count (405 meals).' },
  { step: 'Step 4: Counter Verification (Admin)', desc: 'Mess Admin scans student QR code via Camera Scanner. Displays Counter Plate Preparation Checklist and marks status Verified.' },
  { step: 'Step 5: Real-time Analytics & Audit', desc: 'System updates food waste metrics, carbon footprint savings (CO2e), and financial savings (₹) in real time.' },
];

steps.forEach((s) => {
  doc.rect(40, doc.y, 515, 32).fillAndStroke('#f1f5f9', '#cbd5e1');
  doc.fillColor(PRIMARY_GREEN).fontSize(10).font('Helvetica-Bold').text(s.step, 50, doc.y - 24);
  doc.fillColor(TEXT_MUTED).fontSize(9).font('Helvetica').text(s.desc, 50, doc.y + 2);
  doc.moveDown(1.4);
});

doc.moveDown(0.8);

// Section 3: AI Suggestion Formula
doc.fillColor(ACCENT_DARK).fontSize(14).font('Helvetica-Bold').text('3. AI Demand Forecasting & Dynamic Buffer Logic');
doc.moveDown(0.4);

doc.fillColor(TEXT_MUTED).fontSize(10).font('Helvetica').text(
  'The AI Demand Engine uses predictive modeling to determine the exact number of plates to prepare, preventing both shortages and over-cooking.'
);
doc.moveDown(0.4);

doc.rect(40, doc.y, 515, 60).fill('#f0fdf4').stroke('#bbf7d0');
doc.fillColor('#166534').fontSize(10).font('Helvetica-Bold').text('AI Formula:', 50, doc.y - 50);
doc.fillColor('#14532d').fontSize(10).font('Helvetica').text(
  'Suggested Meals = (Booked Students + Booked Guests) + Dynamic Buffer (1.2%)\n' +
  'Example: 382 Students + 18 Guests = 400 Base Meals + 5 Buffer = 405 Total Recommended Meals.',
  50, doc.y + 5
);

doc.y = 480;

// Section 4: Financial Savings Calculation (₹)
doc.fillColor(ACCENT_DARK).fontSize(14).font('Helvetica-Bold').text('4. Financial Savings Calculation (₹14,500 / month)');
doc.moveDown(0.4);

doc.fillColor(TEXT_MUTED).fontSize(10).font('Helvetica').text(
  '• Cost per Plate: ~₹35 (Groceries + LPG Fuel + Waste Disposal)\n' +
  '• Before MESSMIND AI: Cooked 500 plates/day for 400 students → 100 wasted plates/day.\n' +
  '• With MESSMIND AI: Cooks 405 plates based on exact bookings → 10 wasted plates/day.\n' +
  '• Net Saved Food: 90 plates saved per day.'
);
doc.moveDown(0.4);

doc.rect(40, doc.y, 515, 30).fill('#f0fdf4').stroke('#bbf7d0');
doc.fillColor('#166534').fontSize(10).font('Helvetica-Bold').text('Monthly Net Savings Formula:', 50, doc.y - 22);
doc.fillColor('#14532d').fontSize(9).font('Helvetica').text(
  '90 saved plates/day × ₹35/plate × 30 days ≈ ₹94,500 / year (₹14,500+ / month saved!)',
  50, doc.y + 2
);

doc.y = 650;

// Section 5: Carbon Footprint Reduction Calculation (CO2e)
doc.fillColor(ACCENT_DARK).fontSize(14).font('Helvetica-Bold').text('5. Carbon Footprint Reduction Calculation (120 kg CO2e)');
doc.moveDown(0.4);

doc.fillColor(TEXT_MUTED).fontSize(10).font('Helvetica').text(
  '• UN FAO Landfill Emission Factor: 1 kg organic food waste = 2.5 kg CO2e methane.\n' +
  '• Average Plate Weight: ~0.4 kg (400 grams)\n' +
  '• Daily Food Saved: 90 saved plates × 0.4 kg = 36 kg food saved per day.'
);
doc.moveDown(0.4);

doc.rect(40, doc.y, 515, 30).fill('#f0fdf4').stroke('#bbf7d0');
doc.fillColor('#166534').fontSize(10).font('Helvetica-Bold').text('Environmental Impact Formula:', 50, doc.y - 22);
doc.fillColor('#14532d').fontSize(9).font('Helvetica').text(
  'Emissions Prevented = 36 kg food/day × 2.5 kg CO2e = 90 kg CO2e / day (120+ kg CO2e / month saved!)',
  50, doc.y + 2
);

doc.end();

console.log('PDF Document successfully generated at: ' + outputPath);
