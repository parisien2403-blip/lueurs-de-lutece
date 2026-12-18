# usage: python3 sprite.py nom_fichier "id|début du texte" ... : plusieurs voix dans un seul fichier (limite de fichiers du lien Claude)
import glob,subprocess,json,re,sys
G='/home/claude/game/'; nom=sys.argv[1]
s=open(G+'src/visite.js').read(); toutes=set(re.findall(r"\w\('([^'\n]{3,})'",s))|set(re.findall(r"\[[\d.]+, '([^'\n]{3,})'",s))
parts=[];ent=[];t=0.0
for i,arg in enumerate(sys.argv[2:]):
    idd,deb=arg.split('|',1); c=[x for x in toutes if x.startswith(deb)]; assert len(c)==1,(deb,c); txt=c[0]
    f=glob.glob('/mnt/user-data/uploads/'+idd+'-*.mp3')[0]; o=f'/tmp/cin/sp{i}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af','loudnorm=I=-14:TP=-1:LRA=7,apad=pad_dur=0.6','-ar','44100','-ac','1',o],check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o],capture_output=True,text=True).stdout)
    ent.append(f"{json.dumps(txt,ensure_ascii=False)}: 'a/{nom}.mp3#{t:.2f}-{t+d-0.6:.2f}'"); t+=d; parts.append(o); print(txt[:50])
open('/tmp/cin/sp.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','/tmp/cin/sp.txt','-ar','44100','-b:a','112k',G+f'dist/a/{nom}.mp3'],check=True)
o="    // et celle de Gavroche\n"; s=s.replace(o,"    "+", ".join(ent)+",\n"+o,1); open(G+'src/visite.js','w').write(s)
