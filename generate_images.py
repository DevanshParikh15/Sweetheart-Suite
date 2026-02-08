#!/usr/bin/env python3
"""Generate romantic placeholder images for Sweetheart Suite"""

from PIL import Image, ImageDraw
import os

# Create images directory
img_dir = "client/public/images"
os.makedirs(img_dir, exist_ok=True)

# Define romantic images to generate
images_config = [
    {
        "name": "gallery-1.jpg",
        "title": "Us Together",
        "colors": [(255, 105, 180), (255, 192, 203)],  # Hot pink to light pink
        "text": "💕"
    },
    {
        "name": "gallery-2.jpg",
        "title": "Forever",
        "colors": [(220, 20, 60), (255, 127, 80)],  # Crimson to coral
        "text": "❤️"
    },
    {
        "name": "gallery-3.jpg",
        "title": "My Love",
        "colors": [(199, 21, 133), (218, 112, 214)],  # Medium violet red to orchid
        "text": "💜"
    },
    {
        "name": "gallery-4.jpg",
        "title": "Memories",
        "colors": [(255, 182, 193), (255, 228, 225)],  # Light pink to misty rose
        "text": "✨"
    },
    {
        "name": "gallery-5.jpg",
        "title": "Moments",
        "colors": [(255, 240, 245), (255, 192, 203)],  # Lavender blush to light pink
        "text": "🌹"
    },
    {
        "name": "gallery-6.jpg",
        "title": "Always",
        "colors": [(255, 160, 170), (255, 192, 203)],  # Light salmon to light pink
        "text": "💝"
    }
]

for config in images_config:
    # Create a gradient image
    img = Image.new('RGB', (500, 500), color=config["colors"][0])
    draw = ImageDraw.Draw(img, 'RGBA')
    
    # Draw gradient effect
    for i in range(500):
        r = int(config["colors"][0][0] + (config["colors"][1][0] - config["colors"][0][0]) * i / 500)
        g = int(config["colors"][0][1] + (config["colors"][1][1] - config["colors"][0][1]) * i / 500)
        b = int(config["colors"][0][2] + (config["colors"][1][2] - config["colors"][0][2]) * i / 500)
        draw.line([(0, i), (500, i)], fill=(r, g, b))
    
    # Add text in center
    try:
        # Try to use a larger font
        draw.text((250, 220), config["text"], fill=(255, 255, 255, 200), anchor="mm")
    except:
        draw.text((250, 220), config["text"], fill=(255, 255, 255), anchor="mm")
    
    # Save image
    img.save(os.path.join(img_dir, config["name"]))
    print(f"✅ Created {config['name']}")

print(f"\n✨ All images created in {img_dir}/")
