import django
import os
import sys

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'memories.settings')
django.setup()
from api.models import Service

services = [
    {
        'title': 'Wedding Photography',
        'slug': 'wedding-photography',
        'description': 'Timeless wedding moments captured with a perfect blend of candid and traditional photography.',
        'price': 'Starting from ₹75,000',
        'duration': 'Full Day Coverage',
        'icon': 'camera',
        'order': 1,
        'is_active': True,
    },
    {
        'title': 'Wedding Videography',
        'slug': 'wedding-videography',
        'description': 'Cinematic wedding films that bring your special moments back to life.',
        'price': 'Starting from ₹95,000',
        'duration': 'Cinematic Highlights & Teaser',
        'icon': 'video',
        'order': 2,
        'is_active': True,
    },
    {
        'title': 'Pre-Wedding Photography',
        'slug': 'pre-wedding-photography',
        'description': 'Creative and romantic couple sessions designed around your story.',
        'price': 'Starting from ₹35,000',
        'duration': '4 - 6 Hours Session',
        'icon': 'users',
        'order': 3,
        'is_active': True,
    },
    {
        'title': 'Engagement Photography',
        'slug': 'engagement-photography',
        'description': 'Beautifully capture the excitement and emotions of your engagement.',
        'price': 'Starting from ₹30,000',
        'duration': 'Half Day Coverage',
        'icon': 'ring',
        'order': 4,
        'is_active': True,
    },
    {
        'title': 'Birthday Photography',
        'slug': 'birthday-photography',
        'description': 'Fun, vibrant photography for birthdays and unforgettable celebrations.',
        'price': 'Starting from ₹20,000',
        'duration': '3 - 4 Hours',
        'icon': 'cake',
        'order': 5,
        'is_active': True,
    },
    {
        'title': 'Baby Photoshoot',
        'slug': 'baby-photoshoot',
        'description': 'Natural and adorable portraits capturing precious childhood moments.',
        'price': 'Starting from ₹15,000',
        'duration': '2 - 3 Hours',
        'icon': 'baby',
        'order': 6,
        'is_active': True,
    },
    {
        'title': 'Maternity Photoshoot',
        'slug': 'maternity-photoshoot',
        'description': 'Elegant maternity portraits celebrating the beautiful journey of motherhood.',
        'price': 'Starting from ₹18,000',
        'duration': '2 - 3 Hours',
        'icon': 'heart',
        'order': 7,
        'is_active': True,
    },
    {
        'title': 'Outdoor Photoshoot',
        'slug': 'outdoor-photoshoot',
        'description': 'Creative portraits captured in beautiful outdoor locations.',
        'price': 'Starting from ₹18,000',
        'duration': '3 - 4 Hours',
        'icon': 'mountain',
        'order': 8,
        'is_active': True,
    },
    {
        'title': 'Indoor Studio Photoshoot',
        'slug': 'indoor-studio-photoshoot',
        'description': 'Professional studio portraits with controlled lighting and premium setups.',
        'price': 'Starting from ₹15,000',
        'duration': '2 - 3 Hours',
        'icon': 'studio',
        'order': 9,
        'is_active': True,
    },
    {
        'title': 'Candid Photography',
        'slug': 'candid-photography',
        'description': 'Authentic, unscripted moments captured naturally as they happen.',
        'price': 'Starting from ₹55,000',
        'duration': 'Full Event',
        'icon': 'candid',
        'order': 10,
        'is_active': True,
    },
    {
        'title': 'Traditional Photography',
        'slug': 'traditional-photography',
        'description': 'Classic photography focused on important rituals, family moments, and celebrations.',
        'price': 'Starting from ₹45,000',
        'duration': 'Full Event',
        'icon': 'traditional',
        'order': 11,
        'is_active': True,
    },
    {
        'title': 'Event Photography',
        'slug': 'event-photography',
        'description': 'Complete photography coverage for events and special occasions.',
        'price': 'Starting from ₹25,000',
        'duration': '4 - 6 Hours',
        'icon': 'calendar',
        'order': 12,
        'is_active': True,
    },
    {
        'title': 'Drone Photography',
        'slug': 'drone-photography',
        'description': 'Stunning aerial perspectives for weddings, events, and outdoor productions.',
        'price': 'Starting from ₹25,000',
        'duration': 'Aerial Coverage',
        'icon': 'drone',
        'order': 13,
        'is_active': True,
    },
    {
        'title': 'Product Photography',
        'slug': 'product-photography',
        'description': 'Professional product images designed to showcase your products beautifully.',
        'price': 'Starting from ₹12,000',
        'duration': 'Per Batch / Catalog',
        'icon': 'box',
        'order': 14,
        'is_active': True,
    },
]

for s_data in services:
    s, created = Service.objects.update_or_create(
        slug=s_data['slug'],
        defaults=s_data
    )

valid_slugs = [s['slug'] for s in services]
Service.objects.exclude(slug__in=valid_slugs).delete()
print(f"SUCCESS: Total services in DB: {Service.objects.count()}")
