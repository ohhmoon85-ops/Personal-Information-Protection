export type Category = 'physical' | 'visual' | 'network' | 'software' | 'operation';

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
  tooltip: string;
  category: Category;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  physical: '물리적 보안',
  visual: '시각적 보안',
  network: '네트워크',
  software: '소프트웨어',
  operation: '운영 절차',
};

export const CATEGORY_COLORS: Record<Category, string> = {
  physical: 'bg-blue-100 text-blue-700 border-blue-200',
  visual: 'bg-purple-100 text-purple-700 border-purple-200',
  network: 'bg-teal-100 text-teal-700 border-teal-200',
  software: 'bg-orange-100 text-orange-700 border-orange-200',
  operation: 'bg-gray-100 text-gray-600 border-gray-200',
};

// 제5조 기반 일일 점검 항목
export const dailyItems: ChecklistItem[] = [
  {
    id: 'daily_usb_locker',
    label: 'USB 포트 락커 체결 확인',
    detail:
      '마우스·키보드 포트를 제외한 모든 USB-A, USB-C, Type-C 포트에 물리적 락커(Port Locker)가 삽입·체결되어 있는지 확인',
    tooltip:
      '비인가 매체(USB 드라이브) 삽입을 소프트웨어가 아닌 하드웨어 단계에서 원천 차단합니다. 전용 키(Physical Key)가 없으면 개방이 불가능하여 악성코드 주입 및 데이터 복사 경로를 완전히 봉쇄합니다.',
    category: 'physical',
  },
  {
    id: 'daily_kensington',
    label: '켄싱턴 락(Kensington Lock) 체결 확인',
    detail:
      'PC 본체가 켄싱턴 락을 통해 책상 또는 고정물에 견고하게 결속되어 있는지 확인. 보안 나사(Security Screw)로 케이스 개방이 방지되어 있는지도 점검',
    tooltip:
      'PC 본체 도난을 방지하고, 케이스 물리적 분해를 통한 하드디스크 탈취를 차단합니다. "PC 자체를 가져갈 수도, 열어볼 수도 없는" 상태를 구현하는 핵심 물리 보안 조치입니다.',
    category: 'physical',
  },
  {
    id: 'daily_privacy_filter',
    label: '프라이버시 필터 부착 상태 확인',
    detail:
      '3M 프라이버시 필터가 모니터 전면에 올바르게 부착·고정되어 있는지, 필터 파손이나 들뜸이 없는지 확인',
    tooltip:
      '옆자리·복도·창문 방향에서 모니터 화면을 육안으로 볼 수 없도록 시야각을 정면으로 제한합니다. 숄더 서핑(Shoulder Surfing)을 통한 개인정보 노출을 물리적으로 차단하는 필수 시각 보안 수단입니다.',
    category: 'visual',
  },
  {
    id: 'daily_monitor_angle',
    label: '모니터 배치 각도 적절성 확인',
    detail:
      '모니터 화면이 복도, 창문, 출입구, 방문자 동선을 향하지 않도록 올바르게 배치되어 있는지 확인. 필요 시 각도 조정',
    tooltip:
      '프라이버시 필터와 함께 이중으로 숄더 서핑을 방지합니다. 모니터가 복도나 창문을 향할 경우 필터 효과가 감소하므로 배치 자체가 시각적 정보 보안의 1차 방어선입니다.',
    category: 'visual',
  },
  {
    id: 'daily_kill_switch',
    label: '미사용 시 네트워크 Kill-Switch OFF 확인',
    detail:
      '인터넷 연결이 불필요한 개인정보 처리 작업 중에는 책상 위 RJ45 물리 스위치(Kill-Switch)가 OFF 상태인지 확인. LAN 램프 소등 여부로 재확인',
    tooltip:
      '논리적 방화벽(소프트웨어)을 넘어선 물리적 망 단절 효과를 제공합니다. 스위치 OFF 시 랜선 회로가 물리적으로 단락되어 해킹, 원격 접속, 데이터 유출 경로가 100% 차단됩니다.',
    category: 'network',
  },
  {
    id: 'daily_screen_lock',
    label: '이석 시 화면 잠금(Win+L) 실행 확인',
    detail:
      '자리를 1분 이상 비울 때 Win+L 단축키로 즉시 화면을 잠금했는지 확인. 잠금 해제 시 비밀번호+OTP 2차 인증(MFA) 절차 정상 작동 여부 확인',
    tooltip:
      '이석 중 비인가자의 PC 무단 접근 및 화면 내 개인정보 열람을 방지합니다. MFA와 연계하여 화면 잠금만으로는 부족한 경우에도 OTP 없이는 접근 불가한 이중 보안을 구현합니다.',
    category: 'operation',
  },
  {
    id: 'daily_clean_desk',
    label: '퇴근 시 개인정보 문서 잠금 서랍 보관 확인',
    detail:
      '개인정보가 포함된 출력물·메모·USB 키 등을 잠금 서랍에 보관하고 책상 위에 방치하지 않았는지 확인(Clean Desk 원칙). 서랍 잠금 상태 최종 점검',
    tooltip:
      'Clean Desk 원칙은 야간·휴일 시간대 물리적 침입자의 개인정보 서류 탈취를 방지합니다. 개인정보보호법상 물리적 안전조치 의무(재단 운영 지침 제5조)에 해당하는 필수 이행 항목입니다.',
    category: 'operation',
  },
];

// 제6조 기반 주간 점검 항목 (매주 월요일)
export const weeklyItems: ChecklistItem[] = [
  {
    id: 'weekly_applocker',
    label: 'AppLocker 화이트리스트 최신 갱신 여부 확인',
    detail:
      '이번 주 AppLocker 정책이 관리자에 의해 최신 상태로 갱신되었는지 확인. 인가된 프로그램 목록(엑셀, 전용 선발 프로그램 등) 이외의 .exe 파일 실행 시 차단 여부 테스트',
    tooltip:
      '허가되지 않은 실행 파일(.exe) 및 악성코드의 실행을 화이트리스트 기반으로 원천 차단합니다. 정책이 최신화되지 않으면 신규 악성코드나 비인가 프로그램에 노출될 수 있어 주간 단위 갱신이 필수입니다.',
    category: 'software',
  },
  {
    id: 'weekly_log_access',
    label: '주간 보안 로그 검토 — 비인가 접속 시도 이상 유무 확인',
    detail:
      '지난 7일간 Windows 이벤트 뷰어(Event ID 4625 등)에서 비인가 로그인 시도 기록을 검토. 반복적 실패 로그인, 비업무 시간대 접속 시도 등 이상 징후 파악 후 기록',
    tooltip:
      '계정 탈취(Credential Stuffing) 및 무차별 대입 공격(Brute Force)을 조기에 탐지합니다. 매주 월요일 5분 로그 확인 습관이 침해사고 발생 시 골든 타임(대응 시간)을 결정합니다.',
    category: 'software',
  },
  {
    id: 'weekly_log_usb',
    label: '주간 보안 로그 검토 — USB 삽입 시도 이상 유무 확인',
    detail:
      '지난 7일간 USB 장치 연결 이벤트 로그를 검토. 물리적 락커가 체결된 상태에서의 삽입 시도 기록, 비인가 장치 식별자(VID/PID) 등 이상 징후 파악 후 기록',
    tooltip:
      '물리적 USB 포트 락커의 우회 시도를 소프트웨어 로그로 이중 감지합니다. 내부자 위협 및 외부 침입 징후를 조기에 파악할 수 있으며, 반복 시도 시 물리 보안 강화 조치 여부를 결정하는 근거 데이터가 됩니다.',
    category: 'software',
  },
  {
    id: 'weekly_dlp',
    label: 'DLP 설정 활성화 상태 확인 — 파일 유출 차단 기능 점검',
    detail:
      '① Windows Defender "제어된 폴더 액세스" 활성화 여부 확인 (Windows 보안 → 바이러스 및 위협 방지 → 랜섬웨어 방지). ② 이동식 저장매체(USB 드라이브 등) 쓰기 차단 설정이 유지되고 있는지 확인. ③ 클라우드 스토리지(Google Drive, Dropbox 등) 및 개인 이메일로의 파일 업로드가 차단되어 있는지 확인',
    tooltip:
      'DLP(Data Loss Prevention)는 개인정보가 인가되지 않은 경로(인터넷 업로드, 외부 저장매체)로 유출되는 것을 차단합니다. 설정이 비활성화되거나 우회될 경우 개인정보보호법 제29조 안전조치 의무 위반에 해당할 수 있으므로 주간 단위 확인이 필수입니다.',
    category: 'software',
  },
];
