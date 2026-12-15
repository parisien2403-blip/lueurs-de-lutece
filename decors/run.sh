cd /home/claude/sc; for s in "$@"; do ../bl/bin/python ${s%%:*}.py $( [ "$s" != "${s#*:}" ] && echo b_ ) $FIN 2>&1 | grep -E "OK|Error|line|File" ; done
