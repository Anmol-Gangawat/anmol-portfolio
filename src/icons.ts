import type { IconType } from 'react-icons'
import { FaAws, FaCss3Alt, FaDatabase, FaGitAlt, FaHandshake, FaHtml5, FaJira, FaPuzzlePiece, FaSyncAlt } from 'react-icons/fa'
import { VscAzure, VscVscode } from 'react-icons/vsc'
import {
  SiAntdesign, SiBootstrap, SiDocker, SiExpress, SiGithubactions, SiGraphql, SiJavascript,
  SiJsonwebtokens, SiKubernetes, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPassport,
  SiPostgresql, SiPostman, SiReact, SiRedis, SiRedux, SiSocketdotio, SiTypescript,
} from 'react-icons/si'

export const ICONS: Record<string, [IconType, string]> = {
  js: [SiJavascript, '#f7df1e'], ts: [SiTypescript, '#3b9cff'], nx: [SiNextdotjs, '#ffffff'],
  re: [SiReact, '#61dafb'], h5: [FaHtml5, '#e44d26'], c3: [FaCss3Alt, '#2f7cf6'],
  rx: [SiRedux, '#a879e6'], nd: [SiNodedotjs, '#5fa04e'], ex: [SiExpress, '#ffffff'],
  io: [SiSocketdotio, '#ffffff'], gq: [SiGraphql, '#e10098'], rn: [SiReact, '#61dafb'],
  mg: [SiMongodb, '#47a248'], pg: [SiPostgresql, '#4f8fd8'], my: [SiMysql, '#5b9bd5'],
  rd: [SiRedis, '#ff4438'], aw: [FaAws, '#ff9900'], dk: [SiDocker, '#2496ed'],
  k8: [SiKubernetes, '#5b8cff'], ci: [SiGithubactions, '#2088ff'], az: [VscAzure, '#3b9cff'],
  gt: [FaGitAlt, '#f05032'], jr: [FaJira, '#2684ff'], pm: [SiPostman, '#ff6c37'],
  vs: [VscVscode, '#2f9ae8'], bs: [SiBootstrap, '#a879e6'], ad: [SiAntdesign, '#1890ff'],
  ps: [SiPassport, '#34e27a'], jw: [SiJsonwebtokens, '#f06dff'], sq: [FaDatabase, '#5fa3e0'],
  pr: [FaPuzzlePiece, '#f7c948'], co: [FaHandshake, '#e0b36a'], ag: [FaSyncAlt, '#4fd1c5'],
}