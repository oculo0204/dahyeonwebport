import example from './private.example.json';

/**
 * 개인정보(이름·생년월일·연락처·학력). 저장소에는 자리표시 값(private.example.json)만 올라간다.
 * - 로컬: src/config/private.json (gitignore) — example을 복사해서 채운다
 * - 배포: GitHub Secret `SITE_PRIVATE_JSON` → Actions가 빌드 전에 private.json으로 써 준다
 * 파일이 없으면 자리표시 값으로 동작한다.
 * 주의: 사이트에 보여 주는 값이므로 배포된 사이트(JS 파일)에서는 누구나 볼 수 있다. Secret은 저장소에 안 남게 할 뿐이다.
 */
export type PrivateInfo = typeof example;

const files = import.meta.glob<PrivateInfo>('./private.json', { eager: true, import: 'default' });

export const privateInfo: PrivateInfo = files['./private.json'] ?? example;
