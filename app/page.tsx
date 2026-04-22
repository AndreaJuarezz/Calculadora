"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription } from "@/components/ui/alert-dialog";

export default function Home() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState("");
  const [open, setOpen] = useState(false); // Estado para controlar el diálogo

  const calcular = (operacion: "sumar" | "restar" | "multiplicar" | "dividir" | "potencia") => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResultado("*** Ingresa números válidos.");
      setOpen(true);
      return;
    }

    let res = 0;
    switch (operacion) {
      case "sumar": res = n1 + n2; break;
      case "restar": res = n1 - n2; break;
      case "multiplicar": res = n1 * n2; break;
      case "dividir": res = n1 / n2; break;
      case "potencia": res = Math.pow(n1, n2); break;
    }

    setResultado(res.toFixed(2));
    setOpen(true); // Abrir el diálogo con el resultado
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-5 border rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-center mb-5">Calculadora Básica</h1>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Número 1</label>
        <Input type="text" placeholder="Ingrese número" value={num1} onChange={(e) => setNum1(e.target.value)} />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Número 2</label>
        <Input type="text" placeholder="Ingrese número" value={num2} onChange={(e) => setNum2(e.target.value)} />
      </div>

      <div className="flex justify-center gap-4 mb-4">
        <Button variant="ghost" onClick={() => calcular("sumar")}>Sumar</Button>
        <Button variant="destructive" onClick={() => calcular("restar")}>Restar</Button>
        <Button variant="link" onClick={() => calcular("multiplicar")}>Multiplicar</Button>
        <Button variant="outline" onClick={() => calcular("dividir")}>Dividir</Button>
        <Button variant="secondary" onClick={() => calcular("potencia")}>Potencia</Button>
      </div>

      {/* AlertDialog sin Trigger */}
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="bg-blue-100">
          <AlertDialogHeader>
            <AlertDialogTitle>Resultado de la Operación</AlertDialogTitle>
            <AlertDialogDescription>{resultado}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button onClick={() => setOpen(false)}>Cerrar</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
