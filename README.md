# Discord 인증 사이트 (guilds.join 기반)

로그인 버튼을 누르면 Discord OAuth2 인증 → 서버 자동 입장 + 역할 자동 부여까지 처리하는
Next.js 웹사이트예요. Vercel에 배포하도록 만들었어요.

## 1. Discord Developer Portal 설정

디노봇과 **같은 애플리케이션**을 써도 되고, 새 애플리케이션을 만들어도 돼요.
(같은 앱을 쓰면 Client ID/Secret과 Bot Token을 그대로 재사용할 수 있어서 더 간단해요.)

1. https://discord.com/developers/applications 접속 → 해당 앱 선택
2. 왼쪽 메뉴 **OAuth2** 탭 클릭
3. **CLIENT ID** 복사 (→ `NEXT_PUBLIC_DISCORD_CLIENT_ID`)
4. **CLIENT SECRET** → "Reset Secret" 눌러서 발급 후 복사 (→ `DISCORD_CLIENT_SECRET`)
   - ⚠️ 이 값도 봇 토큰만큼 중요한 비밀값이에요. 코드에 직접 쓰지 말고 반드시 환경변수로만 사용하세요.
5. 같은 화면의 **Redirects** 항목에 아래 URL 추가 (배포 후 실제 도메인으로):
   ```
   https://your-app.vercel.app/api/callback
   ```
   나중에 실제 Vercel 배포 주소가 정해지면 반드시 이 값과 **정확히 똑같이** 업데이트해야 해요.

6. 왼쪽 메뉴 **Bot** 탭 → TOKEN 복사 (→ `DISCORD_BOT_TOKEN`, 디노봇에 쓰는 토큰과 동일해도 무방)

## 2. 서버/역할 ID 확인

1. Discord 앱 → 설정 → 고급 → **개발자 모드** 켜기
2. 서버 아이콘 우클릭 → **서버 ID 복사** (→ `DISCORD_GUILD_ID`)
3. 부여하고 싶은 역할 우클릭(서버 설정 > 역할) → **ID 복사** (→ `DISCORD_ROLE_ID`)

⚠️ **봇의 역할이 부여하려는 역할보다 서버 역할 목록에서 위에 있어야** 역할 부여가 정상 작동해요.
서버 설정 > 역할 탭에서 봇 역할을 드래그해서 최상단 쪽으로 올려주세요.

## 3. 로컬에서 실행해보기 (선택)

```bash
npm install
cp .env.example .env.local   # 값 채워넣기
npm run dev
```

## 4. Vercel 배포

1. 이 폴더를 GitHub 저장소에 올리기 (private 추천 — 토큰이 코드에는 없지만 습관적으로)
2. https://vercel.com 에서 **Add New Project** → 방금 만든 저장소 선택
3. **Environment Variables** 섹션에 `.env.example`에 있는 값들을 전부 등록
   (`NEXT_PUBLIC_REDIRECT_URI`는 일단 아무 값이나 넣고, 배포 후 실제 주소로 다시 수정해도 됨)
4. **Deploy** 클릭
5. 배포 완료되면 나오는 주소(`https://xxxx.vercel.app`)를 복사
6. 그 주소 + `/api/callback` 을:
   - Vercel 환경변수 `NEXT_PUBLIC_REDIRECT_URI`에 반영
   - Discord Developer Portal → OAuth2 → Redirects 에도 **정확히 동일하게** 반영
7. Vercel에서 **Redeploy** (환경변수 바꾸면 재배포해야 반영됨)

## 5. 최종 확인

1. 배포된 사이트 접속 → "Discord로 인증하기" 버튼 클릭
2. Discord 로그인/인증 화면에서 승인
3. `/success` 페이지로 리디렉션되면 정상
4. 실제 Discord 서버에 가서 본인이 입장/역할 부여됐는지 확인

## 문제 해결

- **"인증에 실패했어요" 뜸** → Vercel 프로젝트의 Functions 로그(Vercel 대시보드 > Deployments > 해당 배포 > Logs)에서
  `[verify] callback error:` 로 시작하는 에러 메시지 확인
- **역할이 부여 안 됨** → 봇의 역할 위치가 부여하려는 역할보다 아래에 있을 가능성이 높음 (역할 순서 확인)
- **redirect_uri 관련 에러** → Discord Developer Portal에 등록한 Redirects 값과
  `NEXT_PUBLIC_REDIRECT_URI` 환경변수가 한 글자도 다르지 않게 일치하는지 확인 (마지막 `/` 유무도 체크)
