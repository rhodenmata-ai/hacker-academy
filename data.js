// q: [question, [options], correct index, explanation]
const W=(name,icon,boss,lessons,quiz,tasks)=>({name,icon,boss,lessons,quiz,tasks});
const WORLDS=[
{name:"Networking Village",icon:"🌐",boss:"The Packet Troll",
lessons:[
["What is a network?","A network is two or more devices that can send messages to each other. Your phone and your Wi-Fi router form one. A router is the box that passes messages between networks."],
["IP addresses","An IP address is a device's number on a network, like a house address. An IPv4 address has four numbers from 0 to 255, such as 192.168.1.20. Addresses starting 10., 192.168. or 172.16–172.31. are private: used only inside a local network."],
["Ports and packets","Data travels in small pieces called packets. A port is a numbered door on a device for one kind of service: 80 is HTTP (web), 443 is HTTPS (encrypted web), 53 is DNS (turns names into IP addresses)."]],
quiz:[
["Which is a valid IPv4 address?",["300.1.1.1","192.168.1.20","12.4.9"],1,"It needs four numbers, each 0–255."],
["Which address is private?",["8.8.8.8","10.0.0.5","1.1.1.1"],1,"Addresses starting 10. are private."],
["Which port is HTTPS?",["443","53","80"],0,"443 is encrypted web. 80 is unencrypted."],
["What does DNS do?",["Encrypts files","Turns names into IP addresses","Charges batteries"],1,"DNS is like a contacts list for the internet."]],
tasks:[
{ask:"Packet log (fictional):\n1) 10.0.0.5 → 10.0.0.9 port 443\n2) 10.0.0.7 → 10.0.0.9 port 23 'password=cat123'\nType the sender IP that leaked a password.",a:"10.0.0.7",hint:"Find the line showing readable text, then take the address before the arrow."},
{ask:"Type the port number that the leaked message used (it is Telnet, which has no encryption).",a:"23",hint:"Look after the word 'port' on line 2."}]},
{name:"Linux Caves",icon:"🐧",boss:"The Shell Dragon",
lessons:[
["The terminal","A terminal is a place where you type commands instead of tapping buttons. pwd shows which folder you are in. ls lists what is inside it."],
["Moving and reading","A directory means a folder. cd notes goes into the folder notes. cd .. goes back up. cat file.txt shows a file's text."],
["Hidden files and search","Names starting with a dot are hidden; ls -a shows them. grep word file.txt shows only lines containing that word."]],
quiz:[
["Which command lists files?",["ls","cd","pwd"],0,"ls is short for list."],
["What does cd .. do?",["Deletes a folder","Goes up one folder","Copies a file"],1,".. means the folder above."],
["How do you see hidden files?",["ls -a","cat -h","cd ."],0,"-a means all."],
["What does grep do?",["Finds matching lines","Shuts down","Renames files"],0,"grep searches inside text."]],
tasks:[
{terminal:true,ask:"Treasure hunt: find the secret word hidden in this practice computer, then submit it with: answer WORD",a:"mango",hint:"Try ls, then cd notes, then ls -a."}]},
{name:"Password Castle",icon:"🔐",boss:"The Brute Ogre",
lessons:[
["Strong passwords","Long beats complicated. Four unrelated words make a long passphrase that is easier to remember. Use a different password for every account; a password manager remembers them."],
["Hashing","A hash is a fingerprint of data. Good sites store a hash of your password, not the password. It is not meant to be reversed. Lengths help guess the type: MD5 is 32 hex characters, SHA-1 is 40, SHA-256 is 64. MD5 and SHA-1 are outdated; password storage needs slow, salted methods such as bcrypt or Argon2."],
["Second lock","Two-factor authentication (2FA) asks for something extra, such as a code from an app, so a stolen password alone is not enough."]],
quiz:[
["Strongest choice?",["P@ss1","river-lamp-tiger-cloud-42","qwerty123"],1,"Length and unpredictability win. Never reuse an example you saw online, including this one."],
["A 64-character hex hash is probably…",["MD5","SHA-1","SHA-256"],2,"SHA-256 gives 64 hex characters."],
["Why use 2FA?",["A stolen password is not enough","It speeds up Wi-Fi","It hides your IP"],0,"The attacker also needs the second factor."]],
tasks:[
{strength:true,ask:"Invent a practice password (never type a real one) that scores Strong."},
{ask:"Identify the hash type:\n5d41402abc4b2a76b9719d911017c592\nType md5, sha1 or sha256.",a:"md5",hint:"Count the characters: this one has 32."}]}

,W("Web Harbor","🕸️","The Injection Kraken",[
["How websites work","Your browser sends a request to a server, a computer that serves pages, and gets a response back. HTTPS encrypts that trip. It does not prove the site is honest."],
["SQL injection","A database stores records and SQL is the language used to ask for them. If a site glues your typing into the query, your text can change the query's meaning. The fix is a parameterized query, which keeps data separate from commands."],
["Cross-site scripting (XSS)","If a site shows your text as page code, someone could plant a script that runs in other visitors' browsers. The fix is to escape output, meaning show it as plain text."]],
[["What stops SQL injection?",["Parameterized queries","A longer URL","A dark theme"],0,"Data can no longer become commands."],["What stops XSS?",["Escaping output","More RAM","Hiding the button"],0,"Escaped text is shown, not run."],["HTTPS mainly…",["Encrypts traffic","Guarantees honesty","Removes bugs"],0,"Scam sites can use HTTPS too."]],
[{sql:true,ask:"Mock database, fictional. The login builds: WHERE user='YOUR TEXT'. Make the condition always true to see why this is unsafe. Try: ' OR '1'='1"},{xss:true,ask:"Sandbox guestbook. Post <b>hi</b> and compare the unsafe and safe versions."}]),
W("Cipher Tower","🗝️","The Cipher Sphinx",[
["Encryption","Encryption scrambles data so only someone with the key can read it. A Caesar cipher shifts letters; it is a toy and easy to break. AES is a modern standard."],
["Encoding and keys","Base64 is encoding, not encryption: anyone can reverse it. Public-key systems use a public key to lock and a private key to unlock."]],
[["Is Base64 encryption?",["No","Yes"],0,"No key is needed to reverse it."],["Which key stays secret?",["Private","Public","Neither"],0,"Share only the public key."],["A modern encryption standard:",["AES","Caesar","Base64"],0,"AES is widely used."]],
[{ask:"Decrypt KHOOR (each letter was shifted forward by 3).",a:"hello",hint:"Go back 3: K becomes H."},{ask:"Encrypt the word cat with a shift of 1.",a:"dbu",hint:"c becomes d."}]),
W("Ethics Guild","⚖️","The Rogue Knight",[
["Permission first","Ethical hackers test only systems they own or have written permission to test. Without permission it is illegal, even with good intentions."],
["Scope and reports","Scope lists exactly what may be tested and when. If you find a problem, stop, record it and report it privately."]],
[["A friend says 'test my school's site'. You…",["Refuse without the owner's written permission","Test quietly","Test at night"],0,"Only the owner can authorize it."],["Scope means…",["What is allowed to be tested","Screen size","A password"],0,"Stay inside it."],["You see real customer data. You…",["Stop and report","Copy it","Post it"],0,"Touch no more than needed."]],
[{ask:"Scope: test shop.example.test only. Is mail.example.test in scope? Type yes or no.",a:"no",hint:"Only the listed name counts."}]),
W("Weakness Woods","🔎","The Bug Hydra",[
["Vulnerabilities","A vulnerability is a weakness, such as old software or a default password. A patch is an update that fixes one."],
["Rating risk","CVSS scores severity from 0 to 10; 9.0 and above is critical. Fix the most severe and most exposed problems first."]],
[["A CVSS 9.8 is…",["Critical","Low","Harmless"],0,"9.0–10 is critical."],["Best fix for old software?",["Patch it","Rename it","Ignore it"],0,"Updates close known holes."],["Default passwords should be…",["Changed","Kept","Shared"],0,"Defaults are publicly known."]],
[{ask:"Fictional scan:\nA) Public web server, critical flaw\nB) Offline printer, low flaw\nWhich do you fix first? Type A or B.",a:"a",hint:"Severity and exposure."},{ask:"Config of a practice router:\n1 updates=on\n2 admin_password=admin\n3 firewall=on\nType the number of the unsafe line.",a:"2",hint:"Look for a default."}]),
W("Forensics Museum","🧩","The Phantom Eraser",[
["Evidence","Digital forensics finds out what happened. Work on a copy, and record who handled the evidence (chain of custody)."],
["Clues","Logs are diaries kept by computers. Metadata is data about data, such as when a file was made. Matching hashes show a copy is unchanged."]],
[["You analyze…",["A copy","The only original"],0,"Protect the original."],["Matching SHA-256 hashes suggest…",["The files are identical","The files are safe"],0,"Identical can still be malicious."],["Metadata is…",["Data about data","A virus","A cable"],0,"Dates, authors and more."]],
[{ask:"Fictional log:\n09:02 sam login OK\n03:14 guest login FAIL x40\n03:16 guest login OK\nWhich account was probably broken into?",a:"guest",hint:"Many failures, then success."}]),
W("Wireless Sky","📡","The Evil Twin",[
["Wi-Fi protection","Use WPA3, or WPA2 with a long passphrase. WEP is broken. Change the router's admin password and turn off WPS."],
["Fake hotspots","An evil twin copies a real network's name to lure people. Check the name with staff, and prefer mobile data for sensitive tasks."]],
[["Strongest option?",["WPA3","WEP","Open"],0,"WPA3 is the newest."],["An evil twin is…",["A fake copy of a network","A spare router"],0,"It imitates a trusted name."],["WPS should be…",["Off","On"],0,"Its PIN method is weak."]],
[{ask:"Fictional list:\n1 Cafe_Free (open)\n2 Home (WPA3)\n3 Office (WEP)\nWhich number uses broken encryption?",a:"3",hint:"Which old standard is broken?"}]),
W("Response Fortress","🛡️","The Ransom Wyrm",[
["Defense in layers","Use several protections: updates, least privilege (only the access needed), a firewall, monitoring and offline backups."],
["Incident steps","Prepare, detect, contain (stop the spread), eradicate (remove the cause), recover, then learn from it."]],
[["First after spotting an infected laptop?",["Isolate it from the network","Delete all logs","Ignore it"],0,"Containment limits spread."],["Best protection against ransomware data loss?",["Tested offline backups","Paying","A new wallpaper"],0,"You can restore."],["Least privilege means…",["Only needed access","Everyone is admin"],0,"Less access, less damage."]],
[{ask:"Order the steps: A recover, B contain, C eradicate. Type three letters.",a:"bca",hint:"Stop it, remove it, restore."}]),
W("Code Workshop","🛠️","The Sloppy Golem",[
["Never trust input","Check what comes in: type, length and allowed characters. Do the check on the server, because browser checks can be bypassed."],
["Secrets and errors","Never put passwords or keys in code. Show users simple errors and keep details in private logs. Keep libraries updated."]],
[["Where must validation happen?",["On the server","Only in the browser"],0,"Users control their browser."],["An API key belongs…",["In protected server settings","In public code"],0,"Public code leaks it."],["Errors shown to users should be…",["Simple","Full database details"],0,"Details help attackers."]],
[{ask:"Which line is safe?\n1 page.innerHTML = name\n2 page.textContent = name\nType 1 or 2.",a:"2",hint:"One treats input as plain text."}]),
W("Final Laboratory","🧪","The Grand Auditor",[
["Test stages","An authorized test goes: agree scope, gather information, find weaknesses, safely confirm them, clean up, report."],
["Good reports","A finding states what is wrong, the evidence, the risk and how to fix it."]],
[["What comes first?",["Written scope and permission","Exploiting","Reporting"],0,"No permission, no test."],["After testing you…",["Clean up and report","Leave test accounts"],0,"Leave no new risk."],["A finding must include…",["A fix","A joke"],0,"The goal is repair."]],
[{ask:"Lab machine 'training-box' (fictional). Open ports: 23 Telnet, 443 HTTPS. Which port should be disabled?",a:"23",hint:"Which one is unencrypted?"},{ask:"Telnet's safer replacement is a three-letter protocol. Type it.",a:"ssh",hint:"Secure Shell."}])
];
