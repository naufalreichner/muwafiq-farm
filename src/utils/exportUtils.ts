import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { Sheep } from '../types';

export const exportToExcel = (sheepData: Sheep[]) => {
  // Format the data for Excel output
  const formattedData = sheepData.map(sheep => ({
    'ID': sheep.id,
    'Nama': sheep.name,
    'No Kalung': sheep.nomorKalung,
    'Bobot (kg)': sheep.bobot,
    'Kandang': sheep.kandang,
    'Jenis Kelamin': sheep.jenisKelamin,
    'Harga Jual': sheep.harga,
    'Status Pembelian': sheep.statusPembelian,
    'Pembeli': sheep.pembeli || '-',
    'Tanggal Beli': sheep.tanggalBeli 
      ? new Date(sheep.tanggalBeli).toLocaleDateString('id-ID')
      : '-',
    'No WhatsApp': sheep.nomorWhatsApp || '-',
    'Alamat Pengiriman': sheep.alamatPengiriman || '-',
    'Status Pengiriman': sheep.statusPengiriman || '-',
    'Catatan Pengiriman': sheep.catatanPengiriman || '-',
  }));

  // Create a new workbook and add the data
  const worksheet = XLSX.utils.json_to_sheet(formattedData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data Domba');

  // Generate an Excel file and trigger download
  const dateStr = new Date().toISOString().split('T')[0];
  XLSX.writeFile(workbook, `Laporan_Muwafiq_Farm_${dateStr}.xlsx`);
};

export const generateKuitansiPDF = (sheep: Sheep) => {
  const processPDF = (logoImg?: HTMLImageElement) => {
    // Use a 16:9 landscape format (256mm x 144mm)
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: [256, 144]
    });
    
    // --- HEADER SECTION ---
    doc.setFillColor(255, 255, 255); // white
    doc.setDrawColor(226, 232, 240); // slate-200
    doc.roundedRect(15, 11, 226, 32, 3, 3, 'FD');
    
    if (logoImg) {
      doc.addImage(logoImg, 'JPEG', 18, 12, 30, 30);
    }
    
    const textStartX = logoImg ? 52 : 25;
    
    doc.setTextColor(5, 150, 105); // emerald-600
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(24);
    doc.text('MUWAFIQ FARM', textStartX, 24);
    
    doc.setTextColor(100, 116, 139); // slate-500
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Pusat Peternakan Domba Berkualitas', textStartX, 32);

    doc.setTextColor(5, 150, 105);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('KUITANSI', 236, 24, { align: 'right' });
    
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`INV-${sheep.nomorKalung}`, 236, 32, { align: 'right' });

    // --- CUSTOMER & TRANSACTION META ---
    doc.setTextColor(51, 65, 85); // slate-700
    
    // Left Side: Bill To
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('TAGIHAN KEPADA:', 20, 52);
    
    doc.setFontSize(12);
    doc.text(sheep.pembeli || 'Hamba Allah', 20, 58);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`No. WA : ${sheep.nomorWhatsApp || '-'}`, 20, 64);
    
    const alamatText = `Alamat : ${sheep.alamatPengiriman || '-'}`;
    const alamatLines = doc.splitTextToSize(alamatText, 100);
    doc.text(alamatLines, 20, 70);

    // Right Side: Details
    doc.setFont('helvetica', 'bold');
    doc.text('DETAIL TRANSAKSI', 236, 52, { align: 'right' });
    
    doc.setFont('helvetica', 'normal');
    const transactionDate = sheep.tanggalBeli 
      ? new Date(sheep.tanggalBeli).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })
      : '-';
    doc.text(`Tanggal: ${transactionDate}`, 236, 58, { align: 'right' });

    // Calculate table start dynamically
    const addressHeight = alamatLines.length * 5;
    const tableStartY = 70 + addressHeight + 6;

  // --- TABLE SECTION ---
  autoTable(doc, {
    startY: tableStartY,
    margin: { left: 15, right: 15 },
    head: [['Deskripsi / Jenis', 'No Kalung', 'Gender', 'Bobot', 'Harga']],
    body: [
      [
        `Domba Muwafiq Farm - ${sheep.name || 'Tanpa Nama'}`,
        sheep.nomorKalung,
        sheep.jenisKelamin,
        `${sheep.bobot} kg`,
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(sheep.harga)
      ]
    ],
    theme: 'striped',
    headStyles: { fillColor: [5, 150, 105], textColor: [255, 255, 255], fontStyle: 'bold' },
    styles: { fontSize: 10, cellPadding: 6, textColor: [51, 65, 85] },
    columnStyles: {
      4: { halign: 'right', fontStyle: 'bold' } // Harga right aligned
    }
  });

  // --- FOOTER & TOTAL SECTION ---
  const finalY = (doc as any).lastAutoTable.finalY + 2; // Agak mepet dengan deskripsi/tabel
  
  // Total Box (Di Tengah)
  const boxW = 120;
  const boxX = (256 - boxW) / 2; // Center horizontally
  
  doc.setFillColor(236, 253, 245); // emerald-50
  doc.setDrawColor(16, 185, 129);  // emerald-500
  doc.setLineWidth(0.5);
  doc.roundedRect(boxX, finalY, boxW, 8, 2, 2, 'FD');
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(51, 65, 85);
  doc.text('TOTAL PEMBAYARAN', boxX + 6, finalY + 5.5);
  
  doc.setFontSize(13);
  doc.setTextColor(5, 150, 105); // emerald-600
  doc.text(new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(sheep.harga), boxX + boxW - 6, finalY + 5.5, { align: 'right' });

  // Bottom text
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184); // slate-400 (lighter color for bottom text to be subtle)
  doc.text('Sukron jazaakumullahukhoiron Terima kasih atas kepercayaan Anda bertransaksi dengan Muwafiq Farm Baarakallahufiikum.', 128, 138, { align: 'center' });

    // Save the PDF
    doc.save(`Kuitansi_${sheep.nomorKalung}_${sheep.pembeli?.replace(/\s+/g, '_') || 'Pembeli'}.pdf`);
  };

  const img = new Image();
  img.src = '/Muwafiq.jpg';
  img.onload = () => processPDF(img);
  img.onerror = () => processPDF();
};
