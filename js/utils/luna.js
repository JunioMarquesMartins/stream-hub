// Utility for webOS Luna Bus service calls

export function launchApp(appId, params = {}) {
    return new Promise((resolve, reject) => {
        if (typeof webOS === 'undefined') {
            console.warn('webOS API not available (running in browser?)');
            console.log(`Mock Launch: ${appId}`, params);
            resolve({ returnValue: true, mock: true });
            return;
        }

        const request = webOS.service.request('luna://com.webos.service.applicationManager', {
            method: 'launch',
            parameters: {
                id: appId,
                params: params
            },
            onSuccess: (response) => {
                console.log('App launched successfully', response);
                resolve(response);
            },
            onFailure: (error) => {
                console.error('Failed to launch app', error);
                reject(error);
            }
        });
    });
}

// Map of common streaming apps on webOS
export const STREAMING_APPS = {
    NETFLIX: 'netflix',
    YOUTUBE: 'youtube.leanback.v4',
    AMAZON: 'amazon',
    DISNEY: 'com.disney.disneyplus-prod', // This varies by region, this is a common ID
    BROWSER: 'com.webos.app.browser'
};
