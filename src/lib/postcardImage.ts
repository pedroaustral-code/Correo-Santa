export interface PostcardData {
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.replace(/\r\n/g, "\n").split("\n");
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    const trimmed = paragraph.trim();
    if (!trimmed) {
      lines.push("");
      continue;
    }

    const words = trimmed.split(/\s+/);
    let currentLine = "";

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    }

    if (currentLine) lines.push(currentLine);
  }

  return lines;
}

function safeFileName(nombre: string): string {
  const slug = nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `postal-santa-${slug || "recuerdo"}.png`;
}

export function descargarPostalComoImagen(
  postal: PostcardData,
  fechaFormateada: string
): void {
  const width = 1275;
  const height = 1950;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Fondo crema de la postal
  ctx.fillStyle = "#fdf9ef";
  ctx.fillRect(0, 0, width, height);

  // Marco exterior rojo vino
  const pad = 64;
  ctx.fillStyle = "#fcf7eb";
  ctx.fillRect(pad, pad, width - pad * 2, height - pad * 2);

  ctx.strokeStyle = "#6e1118";
  ctx.lineWidth = 5;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  // Marco interior dorado
  ctx.strokeStyle = "#b5852b";
  ctx.lineWidth = 3;
  ctx.strokeRect(pad + 18, pad + 18, width - (pad + 18) * 2, height - (pad + 18) * 2);

  const innerX = pad + 72;
  const innerRight = width - pad - 72;
  const innerWidth = innerRight - innerX;

  // Cabecera
  ctx.fillStyle = "#13382c";
  ctx.font = 'bold 24px Georgia, "Times New Roman", serif';
  ctx.fillText("CORREO AÉREO  •  POLO NORTE", innerX, pad + 108);

  ctx.fillStyle = "#4f3f31";
  ctx.font = '28px ui-sans-serif, system-ui, "Segoe UI", sans-serif';
  const paraLabel = "Para: ";
  ctx.fillText(paraLabel, innerX, pad + 158);
  const paraWidth = ctx.measureText(paraLabel).width;

  ctx.fillStyle = "#1e1611";
  ctx.font = 'bold 28px ui-sans-serif, system-ui, "Segoe UI", sans-serif';
  const destinatario = `${postal.nombre} (${postal.ciudad})`;
  ctx.fillText(destinatario, innerX + paraWidth, pad + 158, innerWidth - 260);

  // Sello oficial decorativo
  const stampW = 210;
  const stampH = 88;
  const stampX = innerRight - stampW;
  const stampY = pad + 82;

  ctx.fillStyle = "rgba(110, 17, 24, 0.08)";
  ctx.fillRect(stampX, stampY, stampW, stampH);
  ctx.save();
  ctx.strokeStyle = "#6e1118";
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(stampX, stampY, stampW, stampH);
  ctx.restore();

  ctx.fillStyle = "#6e1118";
  ctx.font = 'bold 18px ui-sans-serif, system-ui, "Segoe UI", sans-serif';
  ctx.fillText("SELLO OFICIAL", stampX + 34, stampY + 38);
  ctx.fillStyle = "#1e1611";
  ctx.font = '600 22px Georgia, "Times New Roman", serif';
  ctx.fillText("Polo Norte", stampX + 44, stampY + 66);

  // Línea divisoria superior
  ctx.strokeStyle = "#dccaa6";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(innerX, pad + 206);
  ctx.lineTo(innerRight, pad + 206);
  ctx.stroke();

  // Cuerpo de la carta
  ctx.fillStyle = "#1e1611";
  ctx.font = 'italic 34px "Segoe Script", "Lucida Handwriting", Georgia, serif';
  const lines = wrapText(ctx, postal.respuesta, innerWidth);
  const lineHeight = 52;
  let cursorY = pad + 286;
  const maxBodyY = height - pad - 240;

  for (const line of lines) {
    if (cursorY > maxBodyY) break;
    if (line === "") {
      cursorY += lineHeight * 0.55;
      continue;
    }
    ctx.fillText(line, innerX, cursorY);
    cursorY += lineHeight;
  }

  // Firma
  const firmaY = Math.min(Math.max(cursorY + 36, pad + 560), height - pad - 150);
  ctx.fillStyle = "#6e1118";
  ctx.font = 'bold italic 44px "Segoe Script", "Lucida Handwriting", Georgia, serif';
  ctx.fillText("Santa Claus, Polo Norte", innerX, firmaY);

  // Línea divisoria inferior
  const footerLineY = height - pad - 104;
  ctx.strokeStyle = "#dccaa6";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(innerX, footerLineY);
  ctx.lineTo(innerRight, footerLineY);
  ctx.stroke();

  // Pie de la postal
  ctx.fillStyle = "#574535";
  ctx.font = '24px ui-sans-serif, system-ui, "Segoe UI", sans-serif';
  ctx.fillText(`Matasellos: ${fechaFormateada}`, innerX, footerLineY + 46);

  ctx.fillStyle = "#13382c";
  ctx.font = 'bold 24px ui-sans-serif, system-ui, "Segoe UI", sans-serif';
  const deliveryText = "Entregado por los elfos postales";
  const deliveryWidth = ctx.measureText(deliveryText).width;
  ctx.fillText(deliveryText, innerRight - deliveryWidth, footerLineY + 46);

  // Descargar PNG
  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = safeFileName(postal.nombre);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
