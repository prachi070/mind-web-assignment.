✅ Setup & Run Instructions
1. Clone the Repository:
   git clone https://github.com/your-username/weather-polygon-map.git
   cd weather-polygon-map

2. Install Dependencies:
   npm install

3. Start the Development Server:
   npm run dev


📦 Summary of Libraries Used
Library	          Purpose
React	            Core framework for UI
Leaflet	          Interactive maps
leaflet-draw	    Drawing tools for Leaflet (polygons)
Tailwind CSS	    Styling with utility-first classes
Open-Meteo API	  Weather data source
TypeScript	      Type safety and better development flow


🛠️ Design / Development Remarks
1. Polygon Drawing: The map uses Leaflet + Leaflet-Draw to allow users to draw polygons.
2. Weather API: On polygon draw, the app automatically fetches weather info (like temperature) from the Open-Meteo API using the center coordinates of the polygon.
3. Responsive Design: Built with Tailwind CSS for a responsive, clean layout.
4. Custom Sidebar: A sidebar displays the weather information dynamically based on the polygon selected.
5. Zoom Controls: Zoom buttons are styled to be larger for better UX.

  
<img width="1920" height="1080" alt="Screenshot (229)" src="https://github.com/user-attachments/assets/5cd03e12-3ae0-4578-a493-66c6e43b9d38" />

<img width="1920" height="1080" alt="Screenshot (230)" src="https://github.com/user-attachments/assets/d92a1d08-7d34-40fb-950d-560e4d890ad3" />
