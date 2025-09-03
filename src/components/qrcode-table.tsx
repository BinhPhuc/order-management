"use client";
import { useEffect, useRef } from "react";
import QRCode from "qrcode";
import { getTableLink } from "@/lib/utils";
import { number } from "zod";

interface IQRCodeTableProps {
  number: number;
  token: string;
  width?: number;
}

export default function QRCodeTable({
  number,
  token,
  width = 250,
}: IQRCodeTableProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const qrText = getTableLink({
      tableNumber: number,
      token: token,
    });
    QRCode.toCanvas(canvas, qrText, function (error) {
      if (error) console.error(error);
      console.log("success!");
    });
  }, [number, token]);
  return <canvas ref={canvasRef}></canvas>;
}
