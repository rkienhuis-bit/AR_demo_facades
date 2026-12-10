#!/usr/bin/env python3
"""python3 make_qr.py https://jouw-adres.nl/ar-demo/   ->  qr.png (mat printen, minstens 8 x 8 cm)"""
import sys,subprocess
try:import qrcode
except ImportError:subprocess.check_call([sys.executable,'-m','pip','install','qrcode[pil]']);import qrcode
img=qrcode.make(sys.argv[1],box_size=14,border=4);img.save('qr.png');print('qr.png ->',sys.argv[1])
