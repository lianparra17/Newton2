import http.server
import socketserver
import webbrowser
import os

PORT = 8000
HOST = 'localhost'

def start_server():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    handler = http.server.SimpleHTTPRequestHandler
    try:
        with socketserver.TCPServer((HOST, PORT), handler) as httpd:
            print(f"\nServidor iniciado en http://{HOST}:{PORT}")
            print("Presiona Ctrl+C para detener el servidor")
            webbrowser.open(f'http://{HOST}:{PORT}/Index.html')
            httpd.serve_forever()
    except OSError as e:
        if e.errno == 10048:
            print(f"\nError: El puerto {PORT} ya est\u00e1 en uso.")
            print("Por favor, cierre otras instancias del servidor e intente nuevamente.")
        else:
            print(f"\nError al iniciar el servidor: {e}")
    except KeyboardInterrupt:
        print("\nServidor detenido por el usuario")
    except Exception as e:
        print(f"\nError inesperado: {e}")

if __name__ == "__main__":
    print("Iniciando servidor web local...")
    start_server()
