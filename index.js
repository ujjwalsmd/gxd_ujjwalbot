const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
async function start() {
    const { state, saveCreds } = await useMultiFileAuthState('session');
    const sock = makeWASocket({ auth: state });
    sock.ev.on('creds.update', saveCreds);
    if (!sock.authState.creds.registered) {
        const code = await sock.requestPairingCode("918974782449"); // Yahan apna number daalo
        console.log("CODE IS: " + code);
    }
}
start();