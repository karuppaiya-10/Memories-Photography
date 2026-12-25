from django.db import migrations


def update_site_tagline(apps, schema_editor):
    SiteSettings = apps.get_model('api', 'SiteSettings')
    for settings_obj in SiteSettings.objects.all():
        current = (settings_obj.tagline or '').strip().lower()
        if not current or current.startswith('capturing'):
            settings_obj.tagline = 'Your Memories Make With Me'
            settings_obj.save(update_fields=['tagline'])


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0002_post'),
    ]

    operations = [
        migrations.RunPython(update_site_tagline, migrations.RunPython.noop),
    ]
