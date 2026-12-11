import json, re, pathlib, collections
import pandas as pd
from urllib.request import urlopen
from io import BytesIO

def screen(row):
    q = ' '.join(row['question'].split())
    choices = row['choices']
    labels = list(choices['label'])
    if row['answerKey'] not in labels: return None
    answer = str(choices['text'][labels.index(row['answerKey'])]).strip()
    if not re.fullmatch(r"[A-Za-z]+(?: [A-Za-z]+){0,2}", answer): return None
    if len(answer)>25 or len(q)>180 or not q.endswith('?'): return None
    if re.search(r'\b(following|above|below|diagram|figure|picture|graph|table|chart|these|listed|shown|which statement|which example|best describes|best explains|sex|sexual|suicide|weapon|kill|gun|drug)\b',q,re.I): return None
    if not re.match(r'^(What|Who|Where|When|How many|How much)\b',q,re.I): return None
    if re.search(r'\b'+re.escape(answer)+r'\b',q,re.I): return None
    return answer,q

def main():
    out=[]; seen=set(); counts=collections.Counter(); total=0
    for subset in ('ARC-Easy','ARC-Challenge'):
        for split in ('train','validation','test'):
            url=f'https://huggingface.co/datasets/allenai/ai2_arc/resolve/main/{subset}/{split}-00000-of-00001.parquet'
            with urlopen(url,timeout=120) as response:
                data=pd.read_parquet(BytesIO(response.read()))
            for row in data.to_dict('records'):
                total+=1
                result=screen(row)
                if result is None: continue
                answer,q=result
                key=q.casefold()
                if key in seen: continue
                seen.add(key)
                out.append(dict(id=str(row['id']),answer=answer,question=q,difficulty=1 if subset=='ARC-Easy' else 2,source=subset,split=split))
                counts[subset]+=1
    assert total==7787, total
    path=pathlib.Path('arc-review');path.mkdir(exist_ok=True)
    (path/'candidates.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
    report=dict(source_rows=total,candidates=len(out),held=total-len(out),by_subset=dict(counts),target=5000,review_required=True)
    (path/'report.json').write_text(json.dumps(report,indent=2))
    (path/'LICENSE.txt').write_text('AI2 ARC contributors; https://huggingface.co/datasets/allenai/ai2_arc ; CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/ . Adaptations: screening, whitespace normalization, answer extraction, provisional difficulty mapping. Not approved for gameplay.\n')
    print(json.dumps(report,indent=2))
if __name__=='__main__': main()
