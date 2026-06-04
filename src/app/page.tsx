"use client";

import { useState } from "react";
import Image from "next/image";
import jsPDF from "jspdf";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function IDCardPrinter() {
  const [front, setFront] = useState<string | null>(null);
  const [back, setBack] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("ID_Cards");

  const handleImage = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string | null>>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setter(reader.result as string);
    reader.readAsDataURL(file);
  };

  const generatePDF = () => {
    if (!front || !back) return alert("Upload both images");

    const pdf = new jsPDF("portrait", "mm", "a4");

    const cardWidth = 100;
    const cardHeight = 63;

    const cols = 2;
    const rows = 4;

    const marginX = (210 - cols * cardWidth) / 2;
    const marginY = (297 - rows * cardHeight) / 2;

    // FRONT
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = marginX + c * cardWidth;
        const y = marginY + r * cardHeight;

        pdf.addImage(front, "JPEG", x, y, cardWidth, cardHeight);
      }
    }

    // BACK (mirrored)
    pdf.addPage();

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const mirroredCol = cols - 1 - c;

        const x = marginX + mirroredCol * cardWidth;
        const y = marginY + r * cardHeight;

        pdf.addImage(back, "JPEG", x, y, cardWidth, cardHeight);
      }
    }

    pdf.save(`${fileName}.pdf`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-muted/40">
      <Card className="w-full max-w-xl shadow-lg rounded-2xl">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            ID Card PDF Generator
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Front Upload */}
          <div className="space-y-2">
            <Label>Front Image</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => handleImage(e, setFront)}
            />
            {front && (
              <Image
                src={front}
                alt="Front preview"
                width={240}
                height={96}
                className="rounded-lg border mt-2 object-contain"
                unoptimized
              />
            )}
          </div>

          {/* Back Upload */}
          <div className="space-y-2">
            <Label>Back Image</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => handleImage(e, setBack)}
            />
            {back && (
              <Image
                src={back}
                alt="Back preview"
                width={240}
                height={96}
                className="rounded-lg border mt-2 object-contain"
                unoptimized
              />
            )}
          </div>

          {/* File Name */}
          <div className="space-y-2">
            <Label>File Name</Label>
            <Input
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="Enter file name"
            />
          </div>

          {/* Button */}
          <Button
            onClick={generatePDF}
            className="w-full mt-2"
            disabled={!front || !back}
          >
            Generate PDF
          </Button>
          <Button
            onClick={() => {
              setFront(null);
              setBack(null);
              setFileName("ID_Cards");
            }}
            className="w-full mt-2"
            variant="destructive"
          >
            Clear
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
