const isI2P = req => {
        const host = req.get("host");
        return host.endsWith(".i2p");
}

const generateFullTitle = (i2p, partTitle) => {
        const prepend = (i2p) ? "Charlie's Eepsite" : "Charlie's Website";
        if (partTitle.length == 0) {
                return prepend;
        }

        return `${prepend}: ${partTitle}`;
}

module.exports = { isI2P, generateFullTitle };

