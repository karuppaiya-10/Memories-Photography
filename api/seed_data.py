"""
Seed script to populate the database with sample data for Memories Photography Trichy.
Run: python manage.py shell < api/seed_data.py
Or: python api/seed_data.py
"""
import os
import sys
import random
from io import BytesIO
from django.core.files.base import ContentFile
from PIL import Image, ImageDraw, ImageFont

# Color palette
BG_COLORS = [
    (10, 10, 15),      # Deep night blue-black
    (15, 10, 10),      # Deep film noir
    (12, 12, 12),      # Classic black
    (8, 12, 15),       # Cinematic night
    (15, 15, 10),      # Dark amber
]

TEXT_COLORS = [
    (248, 245, 240),   # Ivory
    (212, 175, 55),    # Gold
    (230, 230, 230),   # Soft white
]

LOCATIONS = [
    'Trichy, Tamil Nadu',
    'Thanjavur, Tamil Nadu',
    'Chennai, Tamil Nadu',
    'Madurai, Tamil Nadu',
    'Ooty, Tamil Nadu',
    'Kodaikanal, Tamil Nadu',
    'Mahabalipuram',
    'Hampi, Karnataka',
]

PROJECTS = [
    {
        'title': 'Traditional Wedding',
        'category': 'wedding',
        'description': 'The timeless beauty of a traditional Tamil wedding — the glow of the kanyadaanam, the exchange of garlands, and the joy on every face as two families unite in love.',
        'location': 'Trichy, Tamil Nadu',
        'is_featured': True,
    },
    {
        'title': 'Temple Wedding',
        'category': 'cultural',
        'description': 'An intimate temple wedding, where ancient Vedic rituals are performed under the divine gaze of the deities. The sacred thread ceremony, the holy fire, and the blessing of the elders.',
        'location': 'Thanjavur, Tamil Nadu',
        'is_featured': True,
    },
    {
        'title': 'Pre-Wedding Stories',
        'category': 'wedding',
        'description': 'Two souls, one story. Pre-wedding portraits capturing the anticipation, laughter, and quiet moments before the big day — set against the golden landscapes of Tamil Nadu.',
        'location': 'Ooty, Tamil Nadu',
        'is_featured': True,
    },
    {
        'title': 'Couple Portraits',
        'category': 'portrait',
        'description': 'Intimate couple portraits in the golden hour, capturing the connection, the laughter, and the love that grows between two people.',
        'location': 'Mahabalipuram',
        'is_featured': True,
    },
    {
        'title': 'Cultural Celebration',
        'category': 'cultural',
        'description': 'A vibrant celebration of Tamil culture — the colours of the veshti, the rhythm of the nadaswaram, and the joy of community gathered in tradition.',
        'location': 'Trichy, Tamil Nadu',
        'is_featured': False,
    },
    {
        'title': 'Birthday Celebration',
        'category': 'event',
        'description': 'Marking another year of life with family, friends, cake, and countless smiles. Every laugh line and tear of joy captured in perfect light.',
        'location': 'Chennai, Tamil Nadu',
        'is_featured': False,
    },
]

SERVICES = [
    {
        'title': 'Wedding Photography',
        'slug': 'wedding-photography',
        'description': 'Full-day coverage of your special day, capturing candid emotions and traditional Tamil wedding rituals with cinematic flair.',
        'price': 'Starting from ₹75,000',
        'duration': 'Full day',
        'icon': 'fa-solid fa-heart',
    },
    {
        'title': 'Candid Photography',
        'slug': 'candid-photography',
        'description': 'Unposed, authentic moments captured as they unfold — the laughter, the tears, the quiet glances between loved ones.',
        'price': 'Starting from ₹55,000',
        'duration': 'Full day',
        'icon': 'fa-solid fa-camera-retro',
    },
    {
        'title': 'Wedding Videography',
        'slug': 'wedding-videography',
        'description': 'Cinematic wedding films that bring your story to life with storytelling, emotion, and the rich culture of Tamil Nadu.',
        'price': 'Starting from ₹95,000',
        'duration': 'Full day',
        'icon': 'fa-solid fa-video',
    },
    {
        'title': 'Pre-Wedding Photography',
        'slug': 'pre-wedding-photography',
        'description': 'Beautiful pre-wedding portraits that capture the anticipation, joy, and connection between two souls about to unite.',
        'price': 'Starting from ₹35,000',
        'duration': '1-2 days',
        'icon': 'fa-solid fa-camera',
    },
    {
        'title': 'Traditional Photography',
        'slug': 'traditional-photography',
        'description': 'Documenting ancient Tamil traditions and rituals with deep respect and artistic vision — preserving heritage through the lens.',
        'price': 'Starting from ₹45,000',
        'duration': 'Per event',
        'icon': 'fa-solid fa-temple',
    },
    {
        'title': 'Birthday & Events',
        'slug': 'birthday-events',
        'description': 'Celebrating life\'s milestones from intimate family gatherings to grand celebrations, capturing every precious moment.',
        'price': 'Starting from ₹20,000',
        'duration': 'Per event',
        'icon': 'fa-solid fa-birthday-cake',
    },
    {
        'title': 'Portrait Photography',
        'slug': 'portrait-photography',
        'description': 'Professional portrait sessions that reveal your true personality, set against the evocative landscapes of Tamil Nadu.',
        'price': 'Starting from ₹12,000',
        'duration': '1-2 hours',
        'icon': 'fa-solid fa-portrait',
    },
    {
        'title': 'Outdoor Photography',
        'slug': 'outdoor-photography',
        'description': 'Adventure-style photography in natural settings — from misty hills to golden beaches, capturing the wild beauty of South India.',
        'price': 'Starting from ₹18,000',
        'duration': 'Full day',
        'icon': 'fa-solid fa-tree',
    },
]

TESTIMONIALS = [
    {
        'name': 'Priya & Rajesh',
        'text': 'Memories Photography captured our wedding like poetry in motion. The way they framed the traditional rituals against the backdrop of the Kaveri river was simply breathtaking. Every photo tells a story.',
        'location': 'Kumbakonam',
        'rating': 5,
    },
    {
        'name': 'Dr. Muthuraman',
        'text': 'As a cultural historian, I was impressed by the depth and respect with which they documented our temple festival. The interplay of light and shadow truly reflects the cinematic soul of Tamil Nadu.',
        'location': 'Chennai',
        'rating': 5,
    },
    {
        'name': 'Anjali Krishnan',
        'text': 'Working with Memories Photography was an absolute joy. Their eye for detail and ability to capture raw emotion sets them apart. Our portraits look like they belong in a gallery.',
        'location': 'Trichy',
        'rating': 5,
    },
    {
        'name': 'The Selvaraj Family',
        'text': 'They didn\'t just take photos — they created timeless art. The monsoon series in the Ghats is a masterpiece. We are forever grateful for these memories.',
        'location': 'Ooty',
        'rating': 5,
    },
]

BLOG_POSTS = [
    {
        'title': 'The Golden Hour: Why It Makes Your Photos Magical',
        'slug': 'golden-hour-photography',
        'excerpt': 'In photography, the golden hour is the period shortly after sunrise or before sunset when the light is warm and soft. Here\'s why it transforms ordinary moments into extraordinary memories.',
        'content': 'The golden hour is a magical time for photographers. During this brief window — typically the first hour after sunrise or the last hour before sunset — the sun sits low on the horizon, casting a warm, golden glow that bathes everything in a flattering light.\n\nThis natural diffusion reduces harsh shadows and creates a soft, even illumination that is particularly flattering for portrait photography. The warm tones also add a sense of warmth and nostalgia that evokes emotion.\n\nFor wedding photography, the golden hour offers the perfect balance between beautiful lighting and comfortable temperatures for the couple. In Tamil Nadu, locations like the banks of the Kaveri river or the steps of the Brihadeeswarar Temple become stunning backdrops during this time.',
        'author_name': 'Arun Kannan',
        'status': 'published',
    },
    {
        'title': 'Capturing Tamil Traditions: The Art of Cultural Photography',
        'slug': 'tamil-culture-photography',
        'excerpt': 'Preserving ancient Tamil rituals through the lens. How we honor tradition while creating contemporary visual stories.',
        'content': 'Tamil Nadu is a land steeped in ancient traditions, and as photographers, we have the privilege of documenting these cultural treasures. From the sacred thread ceremony to the joyous beats of the nadaswaram at weddings, each ritual carries deep meaning.\n\nOur approach to cultural photography focuses on respect and authenticity. We spend time understanding the significance of each tradition before the shoot, ensuring that we capture not just the visual elements but the spiritual essence.\n\nIn Trichy, the ancient temples provide a majestic backdrop for these moments. The interplay of oil lamps, incense, and the soft glow of dawn creates a cinematic atmosphere that we strive to preserve in every frame.',
        'author_name': 'Arun Kannan',
        'status': 'published',
    },
    {
        'title': 'Behind the Lens: A Day at the Trichy Temple Festival',
        'slug': 'trichy-temple-festival-behind-scenes',
        'excerpt': 'An intimate look at how we document the vibrant temple festivals of Tamil Nadu, from preparation to the final frame.',
        'content': 'Documenting a temple festival requires more than just technical skill — it demands cultural sensitivity, patience, and an understanding of the sacred rhythms of the event.\n\nWe arrive early, before the crowds, to scout for compositions and understand the flow of the ceremony. The morning light filtering through the temple gopuram creates dramatic silhouettes, while the afternoon brings the vibrant colors of traditional attire.\n\nThe highlight is often the procession — as the deity emerges from the sanctum, the energy is electric. Capturing the devotion in people\'s faces, the swirl of colors, and the rhythmic beats of traditional drums requires quick reflexes and an intimate knowledge of the event.',
        'author_name': 'Arun Kannan',
        'status': 'published',
    },
]

def create_image(size=(800, 600), bg_color=None, text=None, text_size=36):
    """Create a placeholder image with solid background color and optional text."""
    if bg_color is None:
        bg_color = random.choice(BG_COLORS)
    
    img = Image.new('RGB', size, bg_color)
    draw = ImageDraw.Draw(img)
    
    if text:
        text_color = random.choice(TEXT_COLORS)
        draw.text((size[0]//2, size[1]//2), text, fill=text_color, anchor='mm')
    
    return img


def image_to_file(img, filename):
    """Convert PIL Image to Django ContentFile."""
    buffer = BytesIO()
    img.save(buffer, format='JPEG', quality=85)
    return ContentFile(buffer.getvalue()), filename


def run():
    # Clear existing data
    from api.models import (
        Photographer, Service, Project, GalleryImage,
        Testimonial, ContactMessage, SiteSettings, Post
    )
    Photographer.objects.all().delete()
    Service.objects.all().delete()
    Project.objects.all().delete()
    GalleryImage.objects.all().delete()
    Testimonial.objects.all().delete()
    ContactMessage.objects.all().delete()
    SiteSettings.objects.all().delete()
    Post.objects.all().delete()

    # Create Site Settings
    site = SiteSettings(
        site_name='Memories Photography',
        tagline='Capturing Moments, Creating Memories.',
        primary_email='hello@memoriesphotography.in',
        primary_phone='+91-98765 43210',
        address='Trichy, Tamil Nadu, India',
        facebook='https://facebook.com/memoriesphototrichy',
        instagram='https://instagram.com/memoriesphototrichy',
        youtube='https://youtube.com/memoriesphototrichy',
    )
    logo_img = create_image((200, 80), (10, 10, 15), 'MEMORIES')
    site.logo.save('logo.jpg', image_to_file(logo_img, 'logo.jpg')[0], save=True)
    favicon_img = create_image((64, 64), (212, 175, 55), 'M')
    site.favicon.save('favicon.jpg', image_to_file(favicon_img, 'favicon.jpg')[0], save=True)
    site.save()
    print("✓ Site Settings created")

    # Create Photographer
    photo = Photographer(
        name='Arun Kannan',
        title='Cinematographic Photographer & Visual Storyteller',
        bio='Arun Kannan is a Trichy-based cinematographic photographer who has been capturing life\'s most precious moments for over a decade. His work is deeply rooted in Tamil culture and the landscape of Tamil Nadu.\n\nDrawing inspiration from the ancient temples of Trichy, the flowing Kaveri river, and the warm smiles of the Tamil people, Arun blends traditional South Indian aesthetics with contemporary cinematic techniques. His photography tells stories — quiet, powerful, and deeply human.\n\nWhen he is not behind the camera, Arun conducts photography workshops in Trichy and mentors young artists, sharing his vision of visual storytelling.\n\n"Photography is not about the camera, it is about the moment you freeze in time — the emotion, the light, the story."',
        location='Trichy, Tamil Nadu',
        email='hello@memoriesphotography.in',
        phone='+91-98765 43210',
        instagram='https://instagram.com/memoriesphototrichy',
        facebook='https://facebook.com/memoriesphototrichy',
    )
    profile_img = create_image((600, 800), (12, 12, 16), 'ARUN KANNAN')
    photo.profile_image.save('profile.jpg', image_to_file(profile_img, 'profile.jpg')[0], save=True)
    photo.save()
    print("✓ Photographer created")

    # Create Services
    for i, svc in enumerate(SERVICES):
        s = Service(**svc, order=i)
        s.save()
    print(f"✓ {len(SERVICES)} Services created")

    # Create Projects
    for i, proj in enumerate(PROJECTS):
        p = Project(
            title=proj['title'],
            slug=proj['title'].lower().replace(' ', '-').replace(',', ''),
            description=proj['description'],
            category=proj['category'],
            location=proj['location'],
            is_featured=proj['is_featured'],
            order=i,
            date=f"2024-{random.randint(1,12):02d}-{random.randint(1,28):02d}",
        )
        cover_img = create_image((1200, 800), random.choice(BG_COLORS), proj['title'][:20])
        p.cover_image.save(f'cover-{i+1}.jpg', image_to_file(cover_img, f'cover-{i+1}.jpg')[0], save=True)
        p.save()
        print(f"✓ Project created: {proj['title']}")

    # Create Gallery Images
    all_projects = list(Project.objects.all())
    categories = ['wedding', 'portrait', 'travel', 'nature', 'event', 'cultural']
    gallery_captions = [
        'Golden hour warmth',
        'Devotion in stillness',
        'Through the lens of time',
        'Tamil tradition',
        'River of stories',
        'Sacred geometry',
        'Festival lights',
        'Portrait of grace',
        'Monsoon whispers',
        'Ancient stones',
        'Morning prayers',
        'Cultural tapestry',
        'The sacred and the mundane',
        'Light and shadow',
        'Timeless moments',
        'The colors of faith',
        'Silhouettes of memory',
        'Golden temples',
        'People of Tamil Nadu',
        'Nature\'s palette',
    ]
    
    for i in range(30):
        gi = GalleryImage(
            caption=random.choice(gallery_captions),
            project=random.choice(all_projects),
            category=random.choice(categories),
            is_featured=random.random() > 0.7,
            order=i,
        )
        img = create_image((600, random.randint(400, 900)), random.choice(BG_COLORS))
        gi.image.save(f'gallery-{i+1}.jpg', image_to_file(img, f'gallery-{i+1}.jpg')[0], save=True)
    print("✓ 30 Gallery Images created")

    # Create Testimonials
    for i, test in enumerate(TESTIMONIALS):
        t = Testimonial(
            name=test['name'],
            text=test['text'],
            location=test['location'],
            rating=test['rating'],
            is_active=True,
            order=i,
        )
        if i < 3:
            t_img = create_image((200, 200), random.choice(BG_COLORS), test['name'][:10])
            t.image.save(f'testimonial-{i+1}.jpg', image_to_file(t_img, f'testimonial-{i+1}.jpg')[0], save=True)
        t.save()
    print(f"✓ {len(TESTIMONIALS)} Testimonials created")

    # Create Blog Posts
    for i, post in enumerate(BLOG_POSTS):
        p = Post(
            title=post['title'],
            slug=post['slug'],
            excerpt=post['excerpt'],
            content=post['content'],
            author=photo,
            published_date=f"2024-{random.randint(1,12):02d}-{random.randint(1,28):02d}",
            status=post['status'],
        )
        if i == 0:
            cover_img = create_image((1200, 600), random.choice(BG_COLORS), 'GOLDEN HOUR')
            p.featured_image.save(f'blog-{i+1}.jpg', image_to_file(cover_img, f'blog-{i+1}.jpg')[0], save=True)
        p.save()
        print(f"✓ Blog Post created: {post['title']}")

    print("\n✨ Seed data created successfully!")
    print(f"\nSite: {site.site_name}")
    print(f"Photographer: {photo.name}")
    print(f"Portfolio: {len(Project.objects.all())} projects, {GalleryImage.objects.count()} gallery images")
    print(f"Blog: {Post.objects.count()} posts")
    print("Admin: Create an admin user by running `python manage.py createsuperuser`")


if __name__ == '__main__':
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'memories.settings')
    import django
    django.setup()
    run()
