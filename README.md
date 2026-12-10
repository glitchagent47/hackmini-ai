# hackmini-ai
an ai u can use with cool features just need an ai for some files of firebase and a firebase project, everything is free just need api key
create an env file in which u can save about 10 api keys in this manner=> VITE_GEMINI_1_API_KEY=""
VITE_GEMINI_2_API_KEY=""
VITE_GEMINI_3_API_KEY=""
.....
Also create a file named firebase.json in this format=
{
  "hosting": {
    "site": "",
    "public": "dist",
    "cleanUrls": true,
    "trailingSlash": false,
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "headers": [
      {
        "source": "**/*.@(js|css|mp4|png|jpg|jpeg|gif|svg|woff|woff2|ttf|eot)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000, immutable"
          }
        ]
      },
      {
        "source": "**",
        "headers": [
          {
            "key": "X-Content-Type-Options",
            "value": "nosniff"
          }
        ]
      }
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}

after this create a file .firebaserc in this format=
{
  "projects": {
    "default": ""
  }
}

but in the place of default type your project site
and other......
