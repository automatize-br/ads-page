import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { needsAnswer, readChoice, saveChoices, onConsentChange } from "@/lib/consent";
import { syncMetaPixel } from "@/lib/meta-pixel";

export function SitePrivacy() {
  const path = useRouterState({ select: (state) => state.location.href });
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    setReady(true);
    const update = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setAdvertising(readChoice("advertising") === "granted");
      setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
      void syncMetaPixel(path);
    };
    update();
    void syncMetaPixel(path, true);
    const off = onConsentChange(update);
    let cancelled = false;
    void needsAnswer(["advertising"]).then((needed) => {
      if (!cancelled && needed) setOpen(true);
    });
    return () => {
      cancelled = true;
      off();
    };
  }, [path]);

  const save = (all?: boolean) => {
    saveChoices({ analytics: (all ?? analytics) ? "granted" : "denied", advertising: (all ?? advertising) ? "granted" : "denied" });
    setOpen(false);
  };

  if (!ready) return null;
  return (
    <div className="bg-background px-4 py-3 text-center">
      <button className="text-xs text-muted-foreground underline" onClick={() => {
        setAnalytics(readChoice("analytics") === "granted");
        setAdvertising(readChoice("advertising") === "granted");
        setOpen(true);
      }}>Configurações de cookies</button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Configurações de cookies</DialogTitle>
          <DialogDescription>Escolha se permite medir o uso do site e usar cookies para medir publicidade. Você pode mudar sua escolha aqui a qualquer momento.</DialogDescription>
          <p className="text-sm">Necessários: sempre ativos para o funcionamento do site.</p>
          {gpc && <p className="text-sm text-muted-foreground">O sinal de privacidade do seu navegador bloqueia o rastreamento.</p>}
          <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={analytics && !gpc} disabled={gpc} onChange={(e) => setAnalytics(e.target.checked)} />Análise de uso, fornecida pela Lovable</label>
          <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={advertising && !gpc} disabled={gpc} onChange={(e) => setAdvertising(e.target.checked)} />Publicidade, fornecida pela Meta</label>
          <p className="text-sm text-muted-foreground">Se permitido, a Meta recebe o endereço da página, informações do navegador e cookies para medir visitas e publicidade. Não enviamos compras da Cakto por este Pixel.</p>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => save(false)}>Rejeitar todos</Button>
            <Button variant="outline" disabled={gpc} onClick={() => save(true)}>Aceitar todos</Button>
          </div>
          <Button onClick={() => save()}>Salvar preferências</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}