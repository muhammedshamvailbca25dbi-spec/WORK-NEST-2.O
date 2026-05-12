import http.server
import socketserver
import json
import csv
import os
from datetime import datetime

PORT = 8080
CSV_FILE = 'submissions.csv'

# Ensure CSV file exists and has headers
if not os.path.exists(CSV_FILE):
    with open(CSV_FILE, mode='w', newline='', encoding='utf-8') as file:
        writer = csv.writer(file)
        writer.writerow(['Timestamp', 'FullName', 'Email', 'Phone', 'Product', 'City', 'Units', 'Details'])

class FormHandler(http.server.SimpleHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200, "ok")
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_POST(self):
        if self.path == '/submit':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                
                # Extract fields
                full_name = data.get('fullName', '')
                email = data.get('email', '')
                phone = data.get('phone', '')
                product = data.get('product', '')
                city = data.get('city', '')
                units = data.get('units', '')
                details = data.get('details', '')
                timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                
                # Append to CSV
                with open(CSV_FILE, mode='a', newline='', encoding='utf-8') as file:
                    writer = csv.writer(file)
                    writer.writerow([timestamp, full_name, email, phone, product, city, units, details])
                
                # Send Success Response
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'status': 'success', 'message': 'Submission saved'}).encode('utf-8'))
                
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps({'status': 'error', 'message': str(e)}).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()

Handler = FormHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving at port {PORT}")
    print(f"Form endpoint available at http://localhost:{PORT}/submit")
    print(f"Submissions will be saved to {CSV_FILE}")
    httpd.serve_forever()
