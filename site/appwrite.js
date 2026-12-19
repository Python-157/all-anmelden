import {
    Client,
    Account,
    ID,
    OAuthProvider
} from "https://cdn.jsdelivr.net/npm/appwrite@21.5.0/+esm";

const PROJECT_ID = "6b26ece4003837a344b4";

// Falls dein Projekt nicht in Frankfurt liegt,
// durch deinen Appwrite-Endpoint ersetzen.
const ENDPOINT = "https://fra.cloud.appwrite.io/v1";

export const WEBSITE_URL =
    "https://sites.google.com/view/angemeldetall-anmelden-e51aa/online-a55d5f4b5g4dd5erg55dg5b5f65g4g5f4g4g4g4ggggg89g89st4h8th4s8th4s8th48/security-egseth77t6rs6h66455443tsht6h";

const client = new Client()
    .setEndpoint(ENDPOINT)
    .setProject(PROJECT_ID);

export const account = new Account(client);
export { ID };

export function page(filename) {
    return new URL(filename, location.href).href;
}

export function show(message, error = false) {
    const element = document.getElementById("message");

    if (element) {
        element.textContent = message;
        element.className = error ? "error" : "success";
    }
}

export async function getUser() {
    try {
        return await account.get();
    } catch {
        return null;
    }
}

export async function requireUser() {
    const user = await getUser();

    if (!user) {
        location.replace("login.html");
        return null;
    }

    return user;
}

export async function sendVerification() {
    await account.createVerification({
        url: page("verify.html")
    });
}

export async function openWebsite() {
    const user = await account.get();

    if (!user.emailVerification) {
        throw new Error(
            "Bitte bestätige zuerst deine E-Mail-Adresse."
        );
    }

    location.assign(WEBSITE_URL);
}

export async function oauth(provider) {
    const providers = {
        google: OAuthProvider.Google,
        discord: OAuthProvider.Discord,
        github: OAuthProvider.Github
    };

    if (!providers[provider]) {
        throw new Error("Unbekannter Anbieter.");
    }

    await account.createOAuth2Session({
        provider: providers[provider],
        success: page("dashboard.html"),
        failure: page("login.html?oauth=failed")
    });
}
