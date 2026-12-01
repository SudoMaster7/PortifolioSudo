/**
 * Script anti-flash: roda antes da pintura e aplica o tema salvo
 * direto no <html>, evitando o flash na primeira renderização.
 * Sem escolha salva, o padrão é o tema CLARO (igual ao deusudo.com).
 */
const script = `(function(){try{var k='lb-theme';var s=localStorage.getItem(k);var t=s==='light'||s==='dark'?s:'light';var r=document.documentElement;r.classList.add(t);r.style.colorScheme=t;}catch(e){document.documentElement.classList.add('light');}})();`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
