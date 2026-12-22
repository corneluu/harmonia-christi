// The laptop receives the log and posts it to Discord. No webhook in this repo: everything here is public.
const LOG_URL = "https://cornel.goat-tench.ts.net/log/harmonia-christi/";

export const logAccess = async (code, name = "Unknown") => {
    const timestamp = new Date().toLocaleString('ro-RO');

    const message = {
        username: "Harmonia Christi Log",
        avatar_url: "https://cdn-icons-png.flaticon.com/512/2991/2991112.png", // Generic music icon
        embeds: [
            {
                title: "🔐 Acces Nou",
                color: 5763719, // Green
                fields: [
                    {
                        name: "Membru",
                        value: `**${name}**`,
                        inline: true
                    },
                    {
                        name: "Cod Folosit",
                        value: `\`${code}\``,
                        inline: true
                    },
                    {
                        name: "Data și Ora",
                        value: timestamp,
                        inline: false
                    }
                ],
                footer: {
                    text: "Corneluu Security"
                }
            }
        ]
    };

    try {
        await fetch(LOG_URL + "autentificari", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(message),
        });
    } catch (error) {
        console.error("Failed to log to Discord:", error);
    }
};

export const logFileOpen = async (songTitle, fileType) => {
    const timestamp = new Date().toLocaleString('ro-RO');

    const message = {
        username: "Harmonia Christi Files",
        avatar_url: "https://cdn-icons-png.flaticon.com/512/2991/2991112.png",
        embeds: [
            {
                title: "📂 Fisier Deschis",
                color: 3447003, // Blue
                fields: [
                    {
                        name: "Piesa",
                        value: `**${songTitle}**`,
                        inline: true
                    },
                    {
                        name: "Tip",
                        value: `\`${fileType}\``,
                        inline: true
                    },
                    {
                        name: "Data",
                        value: timestamp,
                        inline: false
                    }
                ],
                footer: {
                    text: "Cornel Security"
                }
            }
        ]
    };

    try {
        await fetch(LOG_URL + "fisiere", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(message),
        });
    } catch (error) {
        console.error("Discord Log Error:", error);
    }
};
