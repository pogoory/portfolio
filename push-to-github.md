# GitHub 저장소에 올리기

아래 명령어를 **프로젝트 폴더**에서 순서대로 실행하세요.

Git이 설치되어 있어야 합니다: https://git-scm.com/download/win

## 1. 터미널에서 프로젝트 폴더로 이동

```bash
cd "d:\@Vibe Coding\test"
```

## 2. Git 초기화 (처음 한 번만)

```bash
git init
```

## 3. 원격 저장소 연결

```bash
git remote add origin https://github.com/pogoory/portfolio.git
```

이미 `origin`이 있다면:

```bash
git remote set-url origin https://github.com/pogoory/portfolio.git
```

## 4. 파일 추가 및 커밋

```bash
git add .
git commit -m "Add portfolio: HTML, CSS, JS with responsive layout and image popup"
```

## 5. GitHub에 푸시

```bash
git branch -M main
git push -u origin main
```

로그인이 필요하면 브라우저 또는 Git Credential Manager가 열립니다.

---

**한 번에 실행 (Git Bash 또는 CMD에서):**

```bash
cd "d:\@Vibe Coding\test"
git init
git remote add origin https://github.com/pogoory/portfolio.git
git add .
git commit -m "Add portfolio: HTML, CSS, JS with responsive layout and image popup"
git branch -M main
git push -u origin main
```
