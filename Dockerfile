FROM electronuserland/builder:wine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

RUN npm install -g electron-builder

COPY . .

RUN npm run build

RUN sed -i 's|/assets|./assets|g' dist/index.html

RUN npm run electron:build
