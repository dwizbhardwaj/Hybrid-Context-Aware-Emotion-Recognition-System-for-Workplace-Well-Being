import os
import certifi
# Ensure Python uses certifi CA bundle
os.environ['SSL_CERT_FILE'] = certifi.where()
os.environ['REQUESTS_CA_BUNDLE'] = certifi.where()

import nltk

print('nltk data path before:', nltk.data.path)
for pkg in ['stopwords','punkt','wordnet']:
    print('downloading', pkg)
    nltk.download(pkg)

print('NLTK downloads complete')
