---
description: Build and Deploy the webOS Application to a TV or Simulator
---

1.  **Package the Application**
    Run the packaging command to create an IPK file.
    ```bash
    ares-package .
    ```

2.  **Install the Application**
    Install the generated IPK file to the target device (defaulting to 'emulator' or asking user).
    **Note**: You need to find the specific .ipk file name generated in step 1.
    ```bash
    # Example command, you must replace the filename with the actual one generated
    ares-install com.streamhub.app_1.0.0_all.ipk -d electron
    ```

3.  **Launch the Application**
    Launch the app on the device.
    ```bash
    ares-launch com.streamhub.app -d electron
    ```
