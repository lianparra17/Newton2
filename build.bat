@echo off
echo Construyendo la aplicaci\u00f3n...

if not exist "dist" mkdir dist
if not exist "dist\js" mkdir dist\js

xcopy /E /Y "src\*" "dist\"

echo Combinando archivos JavaScript...

type src\js\config.js > dist\js\bundle.js
echo. >> dist\js\bundle.js
type src\js\utils.js >> dist\js\bundle.js
echo. >> dist\js\bundle.js
type src\js\core\BaseComponent.js >> dist\js\bundle.js
echo. >> dist\js\bundle.js
type src\js\modules\Navigation.js >> dist\js\bundle.js
echo. >> dist\js\bundle.js
type src\js\modules\YouTubePlayer.js >> dist\js\bundle.js
echo. >> dist\js\bundle.js
type src\js\modules\Animations.js >> dist\js\bundle.js
echo. >> dist\js\bundle.js
type src\js\modules\DownloadHandler.js >> dist\js\bundle.js
echo. >> dist\js\bundle.js
type src\js\app.js >> dist\js\bundle.js
echo. >> dist\js\bundle.js
type src\js\main.js >> dist\js\bundle.js

echo Compilaci\u00f3n completada! Los archivos est\u00e1n en la carpeta 'dist'.
pause
