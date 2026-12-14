import {cloudflareTest} from '@cloudflare/vitest-plugin';
import {defineConfig} from 'vitest/config';
export default defineConfig({
 plugins:[cloudflareTest({
  main:'./server/worker.mjs',
  miniflare:{
   compatibilityDate:'2026-12-08',
   durableObjects:{
    FANTASY:{className:'FantasyLeague',useSQLite:true},
    LOGIN:{className:'PreviewLogin',useSQLite:true},
    MVP:{className:'MvpPoll',useSQLite:true}
   }
  }
 })],
 test:{include:['checks/fantasy-server.test.mjs','checks/mvp-server.test.mjs','checks/official-server.test.mjs']}
});
