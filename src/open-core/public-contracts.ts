export type IndonesiaSchoolZone = 'WIB' | 'WITA' | 'WIT'

export type SchoolLevel = 'TK' | 'SD' | 'SMP' | 'SMA' | 'SMK' | 'PESANTREN'

export interface PublicTenantSummary {
  id: string
  npsn: string
  name: string
  level: SchoolLevel
  timezone: IndonesiaSchoolZone
}

export interface OfficialMobileRelease {
  appId: 'siswa' | 'ortu' | 'staff'
  packageName: string
  downloadUrl: string
}

export const OFFICIAL_APK_RELEASES: OfficialMobileRelease[] = [
  {
    appId: 'siswa',
    packageName: 'sivilize-siswa.apk',
    downloadUrl:
      'https://github.com/muhamadadrian210-debug/sivilize-edu-releases/releases/latest/download/sivilize-siswa.apk',
  },
  {
    appId: 'ortu',
    packageName: 'sivilize-ortu.apk',
    downloadUrl:
      'https://github.com/muhamadadrian210-debug/sivilize-edu-releases/releases/latest/download/sivilize-ortu.apk',
  },
  {
    appId: 'staff',
    packageName: 'sivilize-staff.apk',
    downloadUrl:
      'https://github.com/muhamadadrian210-debug/sivilize-edu-releases/releases/latest/download/sivilize-staff.apk',
  },
]
