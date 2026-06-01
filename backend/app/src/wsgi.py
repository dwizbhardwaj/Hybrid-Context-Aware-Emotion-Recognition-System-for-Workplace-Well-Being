"""
WSGI config for app project.

It exposes the WSGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/5.2/howto/deployment/wsgi/
"""

import os
try:
	import certifi

	os.environ.setdefault("SSL_CERT_FILE", certifi.where())
	os.environ.setdefault("REQUESTS_CA_BUNDLE", certifi.where())
except Exception:
	pass

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "src.settings")

application = get_wsgi_application()
