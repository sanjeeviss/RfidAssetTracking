   import React from 'react';
   import { jsPDF } from 'jspdf';

   const PdfGenerator = () => {
     const generatePDF = () => {
       const doc = new jsPDF();
       doc.text("Hello world!", 10, 10);
       doc.save("generated.pdf");
     };

     return (
       <div style={{marginTop:'100px'}}>
         <h1 >PDF Generator</h1>
         <button onClick={generatePDF}>Generate PDF</button>
       </div>
     );
   };

   export default PdfGenerator;
   