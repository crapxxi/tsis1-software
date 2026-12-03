import json, sys, html
P='/Users/ajsanaolpan/Documents/tsis-soft'
def read(p): return open(f'{P}/{p}',encoding='utf-8').read()
def page(title, parts):
    md = "\n\n---\n\n".join(parts)
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(title)}</title>
<script src="https://cdn.jsdelivr.net/npm/marked@12/marked.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>
<style>
@page {{ size: A4; margin: 16mm 14mm; }}
body {{ font: 10.5pt/1.45 -apple-system, "Segoe UI", Arial, sans-serif; color:#111; }}
h1 {{ font-size: 18pt; border-bottom: 2px solid #115e59; padding-bottom:4px; page-break-before: always; }}
h1:first-of-type {{ page-break-before: avoid; }}
h2 {{ font-size: 13.5pt; color:#115e59; margin-top: 18px; }} h3 {{ font-size: 11.5pt; }}
table {{ border-collapse: collapse; width:100%; margin: 8px 0; font-size: 8.8pt; page-break-inside:auto; }}
th, td {{ border: 1px solid #bbb; padding: 3px 5px; vertical-align: top; text-align:left; }} th {{ background:#eef5f4; }}
tr {{ page-break-inside: avoid; }}
pre {{ background:#f5f5f5; padding:8px; font-size: 8pt; white-space: pre-wrap; word-break: break-word; border-radius:4px; }}
code {{ font-size: 8.8pt; }} blockquote {{ border-left: 3px solid #115e59; margin: 6px 0; padding: 2px 10px; color:#333; }}
.cover {{ text-align:center; margin-top: 70mm; }} .cover h1 {{ border:0; page-break-before: avoid; font-size: 24pt; }}
.mermaid {{ text-align:center; margin: 10px 0; }} hr {{ border:0; }}
</style></head><body>
<div class="cover"><h1>{html.escape(title)}</h1><p>Software Engineering — TSIS #01<br>Turugeldiyev Alikhan · KBTU, School of Information Technology and Engineering, Information Systems<br>Live site: https://alikhan-turugeldiyev.freehosting.dev/<br>Repository: https://github.com/crapxxi/tsis1-software (tag v1.0.1)<br>Date: 2026-12-04</p></div>
<div id="c"></div>
<script>
const md = {json.dumps(md)};
document.getElementById('c').innerHTML = marked.parse(md);
document.querySelectorAll('code.language-mermaid').forEach(c => {{ const d=document.createElement('div'); d.className='mermaid'; d.textContent=c.textContent; c.parentElement.replaceWith(d); }});
mermaid.initialize({{startOnLoad:false, theme:'neutral'}}); mermaid.run().then(()=>document.body.dataset.ready='1');
</script></body></html>"""

diag = "# Diagrams (editable sources in docs/diagrams/)\n\n## Sequence diagram — language switch and contact submit\n\n```mermaid\n"+read('docs/diagrams/sequence.mmd')+"\n```\n\n## Component diagram\n\n```mermaid\n"+read('docs/diagrams/component.mmd')+"\n```\n\n## Use-case diagram (PlantUML source: docs/diagrams/use-case.puml)\n\n```mermaid\n"+read('docs/diagrams/use-case.mmd')+"\n```\n"
report = page("01 Report — Vibe-Coded Personal Website", [read('docs/01-requirements.md'), read('docs/02-content-privacy.md'), read('docs/03-design.md'), diag, read('docs/04-bolt-initial-prompt.md'), read('docs/06-testing.md'), read('docs/08-launch.md')])
ai = page("03 AI Evidence — Prompts, Responses and Evaluation", [read('docs/07-ai-evidence.md'), read('docs/04-bolt-initial-prompt.md')])
open(sys.argv[1]+'/report.html','w',encoding='utf-8').write(report)
open(sys.argv[1]+'/ai.html','w',encoding='utf-8').write(ai)
