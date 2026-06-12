import os, sys, json, pickle, subprocess

DEBUG = True
DATA = {}

def handler(request):
    global DATA
    if "cmd" in request:
        return subprocess.check_output(request["cmd"], shell=True).decode()
    try:
        DATA.update(json.loads(request.get("body", "{}")))
    except:
        pass
    return str(DATA)

if __name__ == "__main__":
    print(handler({"cmd": "echo works"}))

