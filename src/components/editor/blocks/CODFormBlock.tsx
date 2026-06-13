"use client";
import { useNode } from "@craftjs/core";
import { MOROCCAN_CITIES } from "@/lib/utils";

export function CODFormBlock({ buttonText = "Commander maintenant", buttonColor = "#16A34A", title = "Passer ma commande" }: { buttonText?: string; buttonColor?: string; title?: string }) {
  const { connectors: { connect } } = useNode();
  return (
    <div ref={(ref) => { if (ref) connect(ref); }} className="p-6 rounded-2xl bg-white border-2 border-green-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">🔒 Fixe</span>
      </div>
      <div className="space-y-3 pointer-events-none opacity-80">
        <input className="input" placeholder="Nom complet / الاسم الكامل" disabled />
        <input className="input" placeholder="Téléphone / الهاتف" disabled />
        <select className="input" disabled>
          <option>Ville / المدينة</option>
          {MOROCCAN_CITIES.slice(0, 5).map((c) => <option key={c}>{c}</option>)}
        </select>
        <input className="input" placeholder="Adresse complète / العنوان" disabled />
        <button disabled style={{ backgroundColor: buttonColor }} className="w-full py-4 rounded-xl text-white font-bold text-lg">
          {buttonText}
        </button>
      </div>
    </div>
  );
}
CODFormBlock.craft = {
  displayName: "Formulaire COD",
  props: { buttonText: "Commander maintenant", buttonColor: "#16A34A", title: "Passer ma commande" },
  rules: { canDrag: () => false, canDelete: () => false },
};
