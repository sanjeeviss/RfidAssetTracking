import { jsPDF } from 'jspdf';

export const exportToPDF = (title, columns, rows) => {
  // Initialize PDF document
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    compress: true
  });

  // Page dimensions
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 36; // 0.5 inch margins

  // Color scheme
  const colors = {
    primary: '#2c3e50',      // Dark blue
    secondary: '#3498db',    // Blue
    headerBg: '#2c3e50',     // Dark blue
    headerText: '#ffffff',   // White
    rowEven: '#ffffff',      // White
    rowOdd: '#f8f9fa',       // Light gray
    border: '#000000',       // Black borders
    bodyText: '#000000'      // Black text
  };

  // Font settings
  const fonts = {
    title: { size: 18, style: 'bold' },
    subtitle: { size: 14, style: 'bold' },
    header: { size: 10, style: 'bold' },
    body: { size: 9, style: 'normal' },
    footer: { size: 8, style: 'normal' }
  };

  // Layout metrics
  const metrics = {
    rowHeight: 24,
    cellPadding: 6,
    headerPadding: 8,
    lineHeight: 1.2
  };

  const allColumns = ['S.No', ...columns];
  const usableWidth = pageWidth - margin * 2;

  // Smart column width calculation
  const calculateColumnWidths = () => {
    const minWidth = 40;
    const maxWidth = 150;
    const fixedWidths = {
      'S.No': 36,
      'Status': 60,
      'Date': 70,
      'Assigned': 70,
      'Port': 50,
      'Brand': 60,
      'ModelNo': 80,
      'Serial.No': 80,
      'Tag': 120,
      'Email': 120
    };

    // Apply fixed widths where specified
    const widths = allColumns.map(col => fixedWidths[col] || null);

    // Calculate remaining width for other columns
    const remainingCols = allColumns.filter((_, i) => widths[i] === null);
    const usedWidth = widths.reduce((sum, w) => sum + (w || 0), 0);
    const remainingWidth = usableWidth - usedWidth;
    const autoWidth = Math.max(minWidth, Math.min(maxWidth, remainingWidth / remainingCols.length));

    return allColumns.map(col => fixedWidths[col] || autoWidth);
  };

  const colWidths = calculateColumnWidths();
  let y = margin;

  // Draw header section
  const renderHeader = () => {
    y = margin;
    
    // Company title
    doc.setFont('helvetica', fonts.title.style);
    doc.setFontSize(fonts.title.size);
    doc.setTextColor(colors.primary);
    doc.text('Bahwan Cyber Tek', pageWidth / 2, y, { align: 'center' });
    y += fonts.title.size * metrics.lineHeight + 10;
    
    // Report title
    doc.setFont('helvetica', fonts.subtitle.style);
    doc.setFontSize(fonts.subtitle.size);
    doc.setTextColor(colors.secondary);
    doc.text(title.toUpperCase(), pageWidth / 2, y, { align: 'center' });
    y += fonts.subtitle.size * metrics.lineHeight + 6;
    
    // Metadata
    doc.setFont('courier', fonts.footer.style);
    doc.setFontSize(fonts.footer.size);
    doc.setTextColor(colors.primary);
    doc.text(
      `Generated: ${new Date().toLocaleString()} • Page ${doc.internal.getNumberOfPages()}`,
      pageWidth - margin, 
      y, 
      { align: 'right' }
    );
    y += metrics.headerPadding;
    
    // Column headers
    doc.setFont('helvetica', fonts.header.style);
    doc.setFontSize(fonts.header.size);
    doc.setFillColor(colors.headerBg);
    doc.setTextColor(colors.headerText);
    
    // Draw header background with black border
    doc.setDrawColor(colors.border);
    doc.setLineWidth(0.5);
    doc.rect(margin, y, usableWidth, metrics.rowHeight, 'FD');
    
    // Draw column headers
    let x = margin;
    allColumns.forEach((col, i) => {
      // Center text in cell
      const textWidth = doc.getTextWidth(col);
      const xPos = x + (colWidths[i] - textWidth) / 2;
      
      doc.text(col, xPos, y + metrics.rowHeight / 2 + fonts.header.size / 3);
      
      // Draw vertical cell borders
      doc.setDrawColor(colors.border);
      doc.setLineWidth(0.5);
      doc.line(x + colWidths[i], y, x + colWidths[i], y + metrics.rowHeight);
      
      x += colWidths[i];
    });
    
    y += metrics.rowHeight;
  };

  // Initial header render
  renderHeader();

  // Draw table rows with black text
  doc.setFont('helvetica', fonts.body.style);
  doc.setFontSize(fonts.body.size);
  
  rows.forEach((row, rowIndex) => {
    // Alternate row colors
    const fillColor = rowIndex % 2 === 0 ? colors.rowEven : colors.rowOdd;
    doc.setFillColor(fillColor);
    
    // Draw row background with black border
    doc.setDrawColor(colors.border);
    doc.setLineWidth(0.5);
    doc.rect(margin, y, usableWidth, metrics.rowHeight, 'FD');
    
    // Draw row cells with black text
    const fullRow = [rowIndex + 1, ...row];
    let x = margin;
    
    fullRow.forEach((cell, i) => {
      const text = String(cell);
      const maxWidth = colWidths[i] - metrics.cellPadding * 2;
      
      // Set text color to black for body cells
      doc.setTextColor(colors.bodyText);
      
      // Handle text overflow
      const lines = doc.splitTextToSize(text, maxWidth);
      const textHeight = lines.length * fonts.body.size * metrics.lineHeight;
      const yPos = y + (metrics.rowHeight - textHeight) / 2 + fonts.body.size;
      
      // Left-align text in cell
      doc.text(lines, x + metrics.cellPadding, yPos, { maxWidth });
      
      // Draw vertical cell borders
      doc.setDrawColor(colors.border);
      doc.setLineWidth(0.5);
      doc.line(x + colWidths[i], y, x + colWidths[i], y + metrics.rowHeight);
      
      x += colWidths[i];
    });
    
    y += metrics.rowHeight;
    
    // Page break if needed
    if (y > pageHeight - margin - metrics.rowHeight) {
      doc.addPage();
      renderHeader();
    }
  });

  // Draw footer
  doc.setFont('courier', fonts.footer.style);
  doc.setFontSize(fonts.footer.size);
  doc.setTextColor(colors.primary);
  doc.text(
    `Hesperus Automation System Pvt Ltd - ${new Date().getFullYear()}  © Bahwan Cyber Tek`,
    pageWidth / 2,
    pageHeight - margin / 2,
    { align: 'center' }
  );

  // Save PDF with timestamp
  const cleanTitle = title.toLowerCase().replace(/\s+/g, '_');
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  doc.save(`${cleanTitle}_${timestamp}.pdf`);
};