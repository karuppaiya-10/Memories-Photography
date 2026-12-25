from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from django.contrib.auth.models import User
from api.models import Post, Photographer, Service
from rest_framework.authtoken.models import Token
from django.utils import timezone


class PostModelTest(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.photographer = Photographer.objects.create(
            name='Test Photographer',
            title='Test Title',
            bio='Test bio',
            location='Test Location',
        )

    def test_post_creation(self):
        post = Post.objects.create(
            title='Test Blog Post',
            slug='test-blog-post',
            excerpt='This is a test excerpt.',
            content='This is the full content of the test blog post.',
            author=self.photographer,
            status='published',
        )
        self.assertEqual(post.title, 'Test Blog Post')
        self.assertEqual(post.slug, 'test-blog-post')
        self.assertEqual(post.status, 'published')
        self.assertEqual(post.author.name, 'Test Photographer')

    def test_post_str(self):
        post = Post.objects.create(
            title='Test Blog Post',
            slug='test-blog-post',
            excerpt='This is a test excerpt.',
            content='Full content.',
            status='draft',
        )
        self.assertEqual(str(post), 'Test Blog Post')

    def test_post_ordering(self):
        date1 = timezone.now()
        post1 = Post.objects.create(
            title='Older Post',
            slug='older-post',
            excerpt='Excerpt 1',
            content='Content 1',
            published_date=date1,
            status='published',
        )
        date2 = timezone.now()
        post2 = Post.objects.create(
            title='Newer Post',
            slug='newer-post',
            excerpt='Excerpt 2',
            content='Content 2',
            published_date=date2,
            status='published',
        )
        posts = Post.objects.all()
        self.assertEqual(posts.first().title, 'Newer Post')
        self.assertEqual(posts.last().title, 'Older Post')


class PublicPostViewSetTest(APITestCase):
    @classmethod
    def setUpTestData(cls):
        cls.photographer = Photographer.objects.create(
            name='Test Photographer',
            title='Test Title',
            bio='Test bio',
            location='Test Location',
        )
        cls.post1 = Post.objects.create(
            title='Published Post',
            slug='published-post',
            excerpt='Published excerpt',
            content='Published content',
            author=cls.photographer,
            published_date=timezone.now(),
            status='published',
        )
        cls.post2 = Post.objects.create(
            title='Draft Post',
            slug='draft-post',
            excerpt='Draft excerpt',
            content='Draft content',
            author=cls.photographer,
            published_date=timezone.now(),
            status='draft',
        )

    def test_list_posts(self):
        client = APIClient()
        response = client.get('/api/posts/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['results']), 1)
        self.assertEqual(response.data['results'][0]['title'], 'Published Post')

    def test_retrieve_post(self):
        client = APIClient()
        response = client.get(f'/api/posts/{self.post1.id}/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], 'Published Post')
        self.assertEqual(response.data['content'], 'Published content')

    def test_draft_not_accessible(self):
        client = APIClient()
        response = client.get(f'/api/posts/{self.post2.id}/')
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_pagination(self):
        Post.objects.all().delete()
        for i in range(20):
            Post.objects.create(
                title=f'Post {i}',
                slug=f'post-{i}',
                excerpt=f'Excerpt {i}',
                content=f'Content {i}',
                status='published',
                published_date=timezone.now(),
            )
        client = APIClient()
        response = client.get('/api/posts/?page_size=5&page=2')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data['results']), 5)
        self.assertIsNotNone(response.data['next'])
        self.assertIsNotNone(response.data['previous'])

    def test_pagination_max_page_size(self):
        client = APIClient()
        response = client.get('/api/posts/?page_size=100')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertLessEqual(len(response.data['results']), 20)

    def test_public_access_no_auth(self):
        client = APIClient()
        response = client.get('/api/posts/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_empty_list(self):
        Post.objects.all().delete()
        client = APIClient()
        response = client.get('/api/posts/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['results'], [])

    def test_invalid_page(self):
        client = APIClient()
        response = client.get('/api/posts/?page=999')
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


class ServiceAdminAndPublicAPITest(APITestCase):
    @classmethod
    def setUpTestData(cls):
        cls.admin_user = User.objects.create_user(
            username='service_tester',
            password='TestPassword!123',
            is_staff=True,
        )
        cls.token = Token.objects.create(user=cls.admin_user)

    def test_create_service_requires_auth(self):
        client = APIClient()
        res = client.post('/api/admin/services/', {
            'title': 'Haldi Shoot',
            'slug': 'haldi-shoot',
            'price': 'Starting from ₹15,000',
        }, format='json')
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_create_service_with_token_and_blank_description(self):
        client = APIClient()
        client.credentials(HTTP_AUTHORIZATION=f'Token {self.token.key}')
        res = client.post('/api/admin/services/', {
            'title': 'Haldi Photography',
            'slug': 'haldi-photography',
            'description': '',
            'price': 'Starting from ₹18,000',
            'duration': '3 Hours',
            'icon': 'camera',
            'order': 15,
            'is_active': True,
        }, format='json')
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertTrue(Service.objects.filter(slug='haldi-photography').exists())

        # Verify visible in public services list
        pub_res = APIClient().get('/api/services-list/?page_size=100')
        self.assertEqual(pub_res.status_code, status.HTTP_200_OK)
        titles = [s['title'] for s in pub_res.data['results']]
        self.assertIn('Haldi Photography', titles)

    def test_duplicate_slug_returns_clear_400(self):
        Service.objects.create(
            title='Existing Service',
            slug='existing-service',
            description='Existing desc',
        )
        client = APIClient()
        client.credentials(HTTP_AUTHORIZATION=f'Token {self.token.key}')
        res = client.post('/api/admin/services/', {
            'title': 'Existing Service Copy',
            'slug': 'existing-service',
            'description': 'Copy',
        }, format='json')
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('slug', res.data)

    def test_edit_deactivate_and_delete_service_reflected_publicly(self):
        client = APIClient()
        client.credentials(HTTP_AUTHORIZATION=f'Token {self.token.key}')

        # 1. Create
        create_res = client.post('/api/admin/services/', {
            'title': 'Mehndi Photography',
            'slug': 'mehndi-photography',
            'description': 'Vibrant mehndi coverage',
            'price': 'Starting from ₹22,000',
            'duration': '4 Hours',
            'icon': 'candid',
            'order': 15,
            'is_active': True,
        }, format='json')
        self.assertEqual(create_res.status_code, status.HTTP_201_CREATED)
        svc_id = create_res.data['id']

        pub = APIClient().get('/api/services-list/?page_size=500')
        self.assertEqual(pub.status_code, status.HTTP_200_OK)
        self.assertIn('no-store', pub.get('Cache-Control', ''))
        self.assertEqual([s['title'] for s in pub.data['results']], ['Mehndi Photography'])

        # 2. Edit
        edit_res = client.put(f'/api/admin/services/{svc_id}/', {
            'title': 'Mehndi & Sangeet Photography',
            'slug': 'mehndi-photography',
            'description': 'Updated evening coverage',
            'price': 'Starting from ₹28,000',
            'duration': '5 Hours',
            'icon': 'candid',
            'order': 15,
            'is_active': True,
        }, format='json')
        self.assertEqual(edit_res.status_code, status.HTTP_200_OK)

        pub = APIClient().get('/api/services-list/?page_size=500')
        self.assertEqual(pub.data['results'][0]['title'], 'Mehndi & Sangeet Photography')
        self.assertEqual(pub.data['results'][0]['price'], 'Starting from ₹28,000')

        # 3. Soft hide (is_active=False) -> hidden publicly, retained in admin
        hide_res = client.patch(f'/api/admin/services/{svc_id}/', {'is_active': False}, format='json')
        self.assertEqual(hide_res.status_code, status.HTTP_200_OK)
        pub = APIClient().get('/api/services-list/?page_size=500')
        self.assertEqual(pub.data['results'], [])
        admin_list = client.get('/api/admin/services/?page_size=500')
        self.assertEqual(len(admin_list.data['results']), 1)

        # 4. Permanent delete -> removed from DB and public API
        del_res = client.delete(f'/api/admin/services/{svc_id}/')
        self.assertEqual(del_res.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Service.objects.filter(id=svc_id).exists())
        pub = APIClient().get('/api/services-list/?page_size=500')
        self.assertEqual(pub.data['results'], [])
