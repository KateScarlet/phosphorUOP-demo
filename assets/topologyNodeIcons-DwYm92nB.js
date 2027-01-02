var e=new Map,t={datacenter:`datacenter`,data_center:`datacenter`,idc:`datacenter`,server_room:`server_room`,machine_room:`server_room`,room:`server_room`,rack:`rack`,cabinet:`rack`,pdu:`pdu`,ups:`ups`,baremetal:`baremetal`,physical_server:`baremetal`,ecs:`ecs`,cloud_host:`ecs`,vm:`ecs`,host:`host`,k8s_cluster:`k8s_cluster`,k8s_node:`k8s_node`,k8s_namespace:`k8s_namespace`,k8s_deployment:`k8s_workload`,k8s_statefulset:`k8s_workload`,k8s_daemonset:`k8s_workload`,k8s_service:`k8s_service`,k8s_ingress:`k8s_ingress`,k8s_cronjob:`k8s_cronjob`,k8s_pvc:`k8s_pvc`,container_registry:`container_registry`,docker_host:`docker_host`,slb:`slb`,load_balancer:`slb`,alb:`slb`,nlb:`slb`,clb:`slb`,switch:`switch`,router:`router`,sdwan_cpe:`router`,firewall:`firewall`,waf:`waf`,vpn_gateway:`vpn`,vpn:`vpn`,bastion_host:`bastion`,bastion:`bastion`,ids_ips:`ids_ips`,ids:`ids_ips`,ips:`ids_ips`,ddos_mitigation:`ddos`,ddos:`ddos`,net_gap:`net_gap`,dns_server:`dns`,dns:`dns`,gslb:`dns`,wireless_ac:`wireless`,wireless_ap:`wireless`,otn_device:`otn`,otn:`otn`,wdm:`otn`,console_server:`console`,kvm_switch:`console`,mysql:`database`,postgresql:`database`,postgres:`database`,mariadb:`database`,oracle:`database`,sqlserver:`database`,mssql:`database`,tidb:`database`,oceanbase:`database`,dameng:`database`,dm8:`database`,kingbase:`database`,gaussdb:`database`,opengauss:`database`,database:`database`,mongodb:`nosql`,mongo:`nosql`,clickhouse:`olap`,doris:`olap`,starrocks:`olap`,influxdb:`tsdb`,tdengine:`tsdb`,redis:`cache`,memcached:`cache`,valkey:`cache`,cache:`cache`,kafka:`mq`,rabbitmq:`mq`,rocketmq:`mq`,pulsar:`mq`,nats:`mq`,emqx:`mq`,mqtt:`mq`,activemq:`mq`,artemis:`mq`,nsq:`mq`,redpanda:`mq`,mq:`mq`,nginx:`proxy`,haproxy:`proxy`,keepalived:`proxy`,envoy:`proxy`,apisix:`proxy`,gateway:`proxy`,elasticsearch:`search`,opensearch:`search`,etcd:`kv_store`,consul:`kv_store`,zookeeper:`kv_store`,storage:`storage`,nas:`storage`,san:`storage`,ceph:`storage`,minio:`storage`,oss:`storage`,s3:`storage`,business_app:`app`,microservice:`app`,application:`app`,app:`app`};function n(e,t){for(let n of t)if(e.includes(n))return!0;return!1}function r(e){if(e.isCluster)return`cluster`;let r=(e.rawNode?.type_name||``).trim().toLowerCase();if(r&&t[r])return t[r];let a=(e.typeLabel||e.rawNode?.type_label||``).trim().toLowerCase(),o=(e.rawNode?.icon||``).trim().toLowerCase();if(o&&t[o])return t[o];let s=`${r} ${a} ${o}`.trim();if(s){if(n(s,[`server_room`,`machine_room`,`机房`]))return`server_room`;if(n(s,[`datacenter`,`data_center`,`idc`,`数据中心`]))return`datacenter`;if(n(s,[`rack`,`cabinet`,`机柜`]))return`rack`;if(n(s,[`pdu`,`配电`]))return`pdu`;if(n(s,[`ups`,`不间断电源`]))return`ups`;if(n(s,[`baremetal`,`physical_server`,`物理服务器`,`物理机`,`裸金属`]))return`baremetal`;if(n(s,[`ecs`,`cloud_host`,`云服务器`,`虚拟机`,`vm`]))return`ecs`;if(n(s,[`host`,`主机`]))return`host`;if(n(s,[`k8s_cluster`,`kubernetes`,`k8s 集群`,`k8s集群`]))return`k8s_cluster`;if(n(s,[`k8s_node`,`k8s 节点`,`k8s节点`]))return`k8s_node`;if(n(s,[`k8s_namespace`,`命名空间`,`namespace`]))return`k8s_namespace`;if(n(s,[`deployment`,`statefulset`,`daemonset`,`工作负载`]))return`k8s_workload`;if(n(s,[`k8s_service`,`k8s service`]))return`k8s_service`;if(n(s,[`k8s_ingress`,`ingress`]))return`k8s_ingress`;if(n(s,[`cronjob`,`定时任务`]))return`k8s_cronjob`;if(n(s,[`k8s_pvc`,`pvc`,`存储卷`]))return`k8s_pvc`;if(n(s,[`registry`,`镜像仓库`]))return`container_registry`;if(n(s,[`docker`,`podman`,`容器宿主机`]))return`docker_host`;if(n(s,[`k8s`,`容器`]))return`k8s_node`;if(n(s,[`waf`,`web 应用防火墙`,`web应用防火墙`]))return`waf`;if(n(s,[`bastion`,`堡垒机`]))return`bastion`;if(n(s,[`ids_ips`,`入侵检测`,`入侵防御`]))return`ids_ips`;if(n(s,[`ddos`,`清洗`]))return`ddos`;if(n(s,[`net_gap`,`网闸`]))return`net_gap`;if(n(s,[`firewall`,`防火墙`]))return`firewall`;if(n(s,[`vpn`,`隧道`]))return`vpn`;if(n(s,[`dns`,`gslb`,`域名解析`]))return`dns`;if(n(s,[`slb`,`alb`,`nlb`,`clb`,`load_balancer`,`负载均衡`]))return`slb`;if(n(s,[`router`,`sdwan`,`路由器`]))return`router`;if(n(s,[`wireless`,`无线`]))return`wireless`;if(n(s,[`otn`,`wdm`,`光传输`]))return`otn`;if(n(s,[`console`,`kvm`,`串口`]))return`console`;if(n(s,[`switch`,`交换机`]))return`switch`;if(n(s,[`mongo`,`文档`]))return`nosql`;if(n(s,[`clickhouse`,`doris`,`starrocks`,`olap`,`列式`]))return`olap`;if(n(s,[`influx`,`tdengine`,`时序`]))return`tsdb`;if(n(s,[`mysql`,`postgres`,`mariadb`,`oracle`,`tidb`,`oceanbase`,`dameng`,`dm8`,`kingbase`,`gaussdb`,`sqlserver`,`mssql`,`database`,`数据库`]))return`database`;if(n(s,[`redis`,`memcached`,`valkey`,`cache`,`缓存`]))return`cache`;if(n(s,[`kafka`,`rabbitmq`,`rocketmq`,`pulsar`,`nats`,`emqx`,`mqtt`,`activemq`,`artemis`,`nsq`,`redpanda`,`mq`,`消息队列`]))return`mq`;if(n(s,[`elasticsearch`,`opensearch`,`搜索`]))return`search`;if(n(s,[`etcd`,`consul`,`zookeeper`,`键值`]))return`kv_store`;if(n(s,[`nginx`,`haproxy`,`keepalived`,`envoy`,`apisix`,`代理`,`网关`]))return`proxy`;if(n(s,[`storage`,`nas`,`san`,`ceph`,`minio`,`oss`,`s3`,`存储`]))return`storage`;if(n(s,[`business_app`,`microservice`,`application`,`应用`,`业务`,`微服务`]))return`app`}return i(e.category)}function i(e){switch(e){case`网络入口`:return`slb`;case`业务应用`:case`业务与自定义`:case`自定义资产`:return`app`;case`容器平台`:return`k8s_node`;case`计算资源`:return`ecs`;case`消息队列`:return`mq`;case`中间件`:return`cache`;case`数据库`:return`database`;case`存储设施`:return`storage`;case`网络设备`:return`switch`;case`基础设施`:return`baremetal`;case`机房设施`:return`rack`;default:return`asset`}}function a(e){let t=e.trim().replace(/^#/,``);if(t.length===3){let e=Number.parseInt(t[0]+t[0],16),n=Number.parseInt(t[1]+t[1],16),r=Number.parseInt(t[2]+t[2],16);return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:[e,n,r]}if(t.length===6){let e=Number.parseInt(t.slice(0,2),16),n=Number.parseInt(t.slice(2,4),16),r=Number.parseInt(t.slice(4,6),16);return Number.isNaN(e)||Number.isNaN(n)||Number.isNaN(r)?null:[e,n,r]}return null}function o(e,t,n){let r=a(e),i=a(t);if(!r||!i)return e;let o=e=>Math.max(0,Math.min(255,Math.round(e)));return`#${[o(r[0]*(1-n)+i[0]*n),o(r[1]*(1-n)+i[1]*n),o(r[2]*(1-n)+i[2]*n)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function s(e,t,n){switch(e){case`datacenter`:return`
        <path d="M18 45h28" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="20.5" y="22" width="12.5" height="23" rx="1.8" fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="33" y="28" width="10.5" height="17" rx="1.8" fill="none" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M24.5 27h4.5M24.5 32h4.5M24.5 37h4.5M36.5 33h3.5M36.5 38h3.5" stroke="${t}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M26.8 22v-3" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
      `;case`server_room`:return`
        <rect x="18.5" y="19.5" width="27" height="25" rx="2.5" fill="none" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="22" y="23" width="6" height="13.5" rx="1.2" fill="${n}" stroke="${t}" stroke-width="1.6"/>
        <rect x="36" y="23" width="6" height="13.5" rx="1.2" fill="${n}" stroke="${t}" stroke-width="1.6"/>
        <path d="M32 23v13" stroke="${t}" stroke-width="1.5" stroke-dasharray="2 2.5" stroke-linecap="round"/>
        <path d="M28.5 44.5v-4.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v4.5" fill="none" stroke="${t}" stroke-width="1.7"/>
      `;case`rack`:return`
        <rect x="22.5" y="18" width="19" height="27" rx="2.5" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M26 24h8M26 31.5h8M26 39h8" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="37.5" cy="24" r="1.1" fill="${t}"/>
        <circle cx="37.5" cy="31.5" r="1.1" fill="${t}"/>
        <circle cx="37.5" cy="39" r="1.1" fill="${t}"/>
        <path d="M26 45v2M38 45v2" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
      `;case`pdu`:return`
        <rect x="18" y="25.5" width="28" height="13" rx="3" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <rect x="21.5" y="29" width="5" height="6" rx="1" fill="none" stroke="${t}" stroke-width="1.5"/>
        <circle cx="31.5" cy="32" r="2.2" fill="none" stroke="${t}" stroke-width="1.6"/>
        <circle cx="38.5" cy="32" r="2.2" fill="none" stroke="${t}" stroke-width="1.6"/>
        <path d="M24 20v5.5M40 20v5.5" stroke="${t}" stroke-width="1.7" stroke-linecap="round"/>
      `;case`ups`:return`
        <rect x="22" y="20.5" width="20" height="24.5" rx="3" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M28 20.5v-2a1.2 1.2 0 0 1 1.2-1.2h5.6a1.2 1.2 0 0 1 1.2 1.2v2" fill="none" stroke="${t}" stroke-width="1.7"/>
        <path d="M33.2 25.5L28.2 33h3.6l-1 6.5 5-7.5h-3.6Z" fill="${t}"/>
      `;case`baremetal`:return`
        <rect x="18" y="20.5" width="28" height="9.5" rx="2.4" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M22 25.2h8" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="38.5" cy="25.2" r="1.2" fill="${t}"/>
        <circle cx="42.2" cy="25.2" r="1.2" fill="${t}" fill-opacity="0.45"/>
        <rect x="18" y="34" width="28" height="9.5" rx="2.4" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M22 38.8h8" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="38.5" cy="38.8" r="1.2" fill="${t}"/>
        <circle cx="42.2" cy="38.8" r="1.2" fill="${t}" fill-opacity="0.45"/>
      `;case`ecs`:return`
        <path d="M23.5 36.5h-1.8a5.8 5.8 0 0 1-1.1-11.5 8.8 8.8 0 0 1 16.9-2 6.2 6.2 0 0 1 4.9 11.1"
              fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="26.5" y="32" width="11" height="11" rx="2.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <rect x="30" y="35.5" width="4" height="4" rx="0.8" fill="${t}"/>
        <path d="M30 29.5v2.5M34 29.5v2.5M30 43v2.5M34 43v2.5M24 35.5h2.5M24 39.5h2.5M37.5 35.5H40M37.5 39.5H40"
              stroke="${t}" stroke-width="1.5" stroke-linecap="round"/>
      `;case`host`:return`
        <rect x="18.5" y="20.5" width="27" height="19" rx="2.8" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M24 27l3.5 3-3.5 3M30.5 33h6.5" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M26.5 44h11M32 39.5V44" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
      `;case`k8s_cluster`:return`
        <polygon points="32,18 44,24.8 44,39.2 32,46 20,39.2 20,24.8" fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="32" cy="32" r="4.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <path d="M32 18v9.8M32 36.2V46M20 24.8l8.4 4.9M35.6 34.3l8.4 4.9M44 24.8l-8.4 4.9M28.4 34.3L20 39.2"
              stroke="${t}" stroke-width="1.5" stroke-linecap="round"/>
      `;case`k8s_node`:return`
        <polygon points="32,18 44,25 44,39 32,46 20,39 20,25" fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <polygon points="32,24.5 38.5,28.2 32,32 25.5,28.2" fill="none" stroke="${t}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M25.5 28.2v7.5L32 39.5l6.5-3.8v-7.5M32 32v7.5" fill="none" stroke="${t}" stroke-width="1.6" stroke-linejoin="round"/>
      `;case`k8s_namespace`:return`
        <rect x="19" y="19" width="26" height="26" rx="4" fill="none" stroke="${t}" stroke-width="1.8" stroke-dasharray="3.5 3"/>
        <rect x="26" y="26" width="12" height="12" rx="2.5" fill="${n}" stroke="${t}" stroke-width="1.8"/>
      `;case`k8s_workload`:return`
        <rect x="27" y="19" width="10" height="10" rx="2.4" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <rect x="19" y="34.5" width="10" height="10" rx="2.4" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <rect x="35" y="34.5" width="10" height="10" rx="2.4" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M32 29v3M24 34.5V32h16v2.5" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`k8s_service`:return`
        <circle cx="32" cy="22" r="3.8" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <circle cx="21.5" cy="41.5" r="3.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <circle cx="32" cy="41.5" r="3.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <circle cx="42.5" cy="41.5" r="3.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <path d="M32 25.8v12.5M29.4 24.8l-6.6 13.8M34.6 24.8l6.6 13.8" stroke="${t}" stroke-width="1.6" stroke-linecap="round"/>
      `;case`k8s_ingress`:return`
        <path d="M30 20h11a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H30" fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M19 32h16M30.5 27l5 5-5 5" fill="none" stroke="${t}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`k8s_cronjob`:return`
        <circle cx="32" cy="32" r="12" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M32 25.5V32l4.8 2.8" fill="none" stroke="${t}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`k8s_pvc`:return`
        <ellipse cx="32" cy="23" rx="10" ry="3.8" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M22 23v12.5c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8V23" fill="none" stroke="${t}" stroke-width="1.8"/>
        <path d="M25 44.5h14M32 39.3v5.2" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
      `;case`container_registry`:return`
        <polygon points="32,19 45,25.5 32,32 19,25.5" fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <polyline points="19,32 32,38.5 45,32" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="19,38.5 32,45 45,38.5" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`docker_host`:return`
        <rect x="21" y="22.5" width="6" height="5.5" rx="1" fill="${n}" stroke="${t}" stroke-width="1.6"/>
        <rect x="29" y="22.5" width="6" height="5.5" rx="1" fill="${n}" stroke="${t}" stroke-width="1.6"/>
        <rect x="21" y="29.5" width="6" height="5.5" rx="1" fill="none" stroke="${t}" stroke-width="1.6"/>
        <rect x="29" y="29.5" width="6" height="5.5" rx="1" fill="none" stroke="${t}" stroke-width="1.6"/>
        <rect x="37" y="29.5" width="6" height="5.5" rx="1" fill="none" stroke="${t}" stroke-width="1.6"/>
        <path d="M18 38.5h28l-2.8 5.5H20.8Z" fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
      `;case`slb`:return`
        <circle cx="21.5" cy="32" r="3.4" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M25 32h16.5M25 32c4.5 0 5.5-9.5 14.5-9.5M25 32c4.5 0 5.5 9.5 14.5 9.5"
              fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <polyline points="37.5,20 40.5,22.5 37.5,25" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="39,29.5 42,32 39,34.5" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="37.5,39 40.5,41.5 37.5,44" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`switch`:return`
        <rect x="18" y="21.5" width="28" height="21" rx="3" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M22.5 28h13M32.5 25.5l3 2.5-3 2.5" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M41.5 34h-13M31.5 31.5l-3 2.5 3 2.5" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M23 39h2.5M28 39h2.5M33 39h2.5M38 39h2.5" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
      `;case`router`:return`
        <circle cx="32" cy="32" r="12.5" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M32 23.5v5.5M29.5 26l2.5-2.5 2.5 2.5" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M32 40.5V35M29.5 38l2.5 2.5 2.5-2.5" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M23.5 32H29M26 29.5L23.5 32 26 34.5" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M40.5 32H35M38 29.5L40.5 32 38 34.5" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`firewall`:return`
        <path d="M32 18.5l11.5 4.5v8.5c0 7-4.8 12.2-11.5 14.8-6.7-2.6-11.5-7.8-11.5-14.8V23Z"
              fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M22.5 29h19M24 35h16M32 23v6M28 29v6M36 29v6M32 35v5.5"
              stroke="${t}" stroke-width="1.5" stroke-linecap="round"/>
      `;case`waf`:return`
        <path d="M32 18.5l11.5 4.5v8.5c0 7-4.8 12.2-11.5 14.8-6.7-2.6-11.5-7.8-11.5-14.8V23Z"
              fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="32" cy="31.5" r="5.5" fill="none" stroke="${t}" stroke-width="1.6"/>
        <path d="M26.5 31.5h11M32 26c1.8 1.8 1.8 9.2 0 11M32 26c-1.8 1.8-1.8 9.2 0 11" fill="none" stroke="${t}" stroke-width="1.4"/>
      `;case`vpn`:return`
        <rect x="23" y="30.5" width="18" height="12.5" rx="2.8" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M27 30.5v-4a5 5 0 0 1 10 0v4" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="32" cy="36" r="1.6" fill="${t}"/>
        <path d="M32 37.6v2.2" stroke="${t}" stroke-width="1.7" stroke-linecap="round"/>
      `;case`bastion`:return`
        <path d="M32 18.5l11.5 4.5v8.5c0 7-4.8 12.2-11.5 14.8-6.7-2.6-11.5-7.8-11.5-14.8V23Z"
              fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="29.8" cy="31.5" r="2.8" fill="none" stroke="${t}" stroke-width="1.7"/>
        <path d="M32.6 31.5h5.8M36.5 31.5v2.6" stroke="${t}" stroke-width="1.7" stroke-linecap="round"/>
      `;case`ids_ips`:return`
        <path d="M18.5 32c3.2-5.6 8.2-8.8 13.5-8.8s10.3 3.2 13.5 8.8c-3.2 5.6-8.2 8.8-13.5 8.8S21.7 37.6 18.5 32Z"
              fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="32" cy="32" r="4" fill="none" stroke="${t}" stroke-width="1.8"/>
        <circle cx="32" cy="32" r="1.4" fill="${t}"/>
      `;case`ddos`:return`
        <path d="M18.5 25c1.8-1.6 3.6-1.6 5.4 0s3.6 1.6 5.4 0M18.5 32c1.8-1.6 3.6-1.6 5.4 0s3.6 1.6 5.4 0M18.5 39c1.8-1.6 3.6-1.6 5.4 0s3.6 1.6 5.4 0"
              fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M35 20.5l9.5 3.8v7.2c0 5.8-3.8 10-9.5 12.2-2.8-1.1-5-3-6.4-5.7"
              fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`net_gap`:return`
        <rect x="19" y="21" width="6" height="22" rx="1.8" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <rect x="39" y="21" width="6" height="22" rx="1.8" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M27.5 32h9M33.5 29l3 3-3 3" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`dns`:return`
        <circle cx="32" cy="32" r="12" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M20 32h24M32 20c3.6 3.4 3.6 20.6 0 24M32 20c-3.6 3.4-3.6 20.6 0 24" fill="none" stroke="${t}" stroke-width="1.6"/>
      `;case`wireless`:return`
        <path d="M20 28a17 17 0 0 1 24 0" fill="none" stroke="${t}" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M24 32.5a11.5 11.5 0 0 1 16 0" fill="none" stroke="${t}" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M28 37a6 6 0 0 1 8 0" fill="none" stroke="${t}" stroke-width="1.9" stroke-linecap="round"/>
        <circle cx="32" cy="41.5" r="2" fill="${t}"/>
      `;case`otn`:return`
        <polygon points="32,20 43.5,41 20.5,41" fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M17 31.5h8.5M38.5 29l8-2.5M40 33.5h6.5M41.5 38l5.5 2" stroke="${t}" stroke-width="1.6" stroke-linecap="round"/>
      `;case`console`:return`
        <rect x="18" y="22" width="28" height="20" rx="2.8" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M22.5 28l2.8 2.3-2.8 2.3M27.5 32.6h4.5" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="37.5" cy="30.3" r="1.2" fill="${t}"/>
        <circle cx="41.5" cy="30.3" r="1.2" fill="${t}"/>
        <path d="M22.5 37.5h19" stroke="${t}" stroke-width="1.7" stroke-dasharray="2.5 2.5" stroke-linecap="round"/>
      `;case`database`:return`
        <path d="M21 23v18c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V23Z" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <ellipse cx="32" cy="23" rx="11" ry="4.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <path d="M21 29.2c0 2.3 4.9 4.2 11 4.2s11-1.9 11-4.2" fill="none" stroke="${t}" stroke-width="1.7"/>
        <path d="M21 35.4c0 2.3 4.9 4.2 11 4.2s11-1.9 11-4.2" fill="none" stroke="${t}" stroke-width="1.7"/>
      `;case`nosql`:return`
        <rect x="20" y="20" width="24" height="24" rx="3.5" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M27.5 25.5c-1.6 0-2 1-2 2.3v1.8c0 1.2-.7 2-1.7 2.4 1 .4 1.7 1.2 1.7 2.4v1.8c0 1.3.4 2.3 2 2.3"
              fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M36.5 25.5c1.6 0 2 1 2 2.3v1.8c0 1.2.7 2 1.7 2.4-1 .4-1.7 1.2-1.7 2.4v1.8c0 1.3-.4 2.3-2 2.3"
              fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="32" cy="32" r="1.6" fill="${t}"/>
      `;case`olap`:return`
        <rect x="20.5" y="32" width="5" height="11" rx="1.2" fill="${n}" stroke="${t}" stroke-width="1.7"/>
        <rect x="29.5" y="22.5" width="5" height="20.5" rx="1.2" fill="${n}" stroke="${t}" stroke-width="1.7"/>
        <rect x="38.5" y="27" width="5" height="16" rx="1.2" fill="${n}" stroke="${t}" stroke-width="1.7"/>
        <path d="M18 43.5h28" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
      `;case`tsdb`:return`
        <path d="M19.5 20.5v22.5h25" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M22.5 34.5l4.2-6 4 4.5 4.8-8.5 4 6 3.5-2.5" fill="none" stroke="${t}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="35.5" cy="24.5" r="1.7" fill="${t}"/>
      `;case`cache`:return`
        <polygon points="32,19 45,26 32,33 19,26" fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <polyline points="19,32.5 32,39.5 45,32.5" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="19,38.5 32,45.5 45,38.5" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M33 22l-3.8 4.6h2.6l-.8 3.9 3.8-4.6h-2.6Z" fill="${t}"/>
      `;case`mq`:return`
        <path d="M26 32h9.5M26 32l10.5-8.5M26 32l10.5 8.5" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="22.8" cy="32" r="4.5" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <circle cx="39.5" cy="22.5" r="3.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <circle cx="41" cy="32" r="3.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <circle cx="39.5" cy="41.5" r="3.2" fill="none" stroke="${t}" stroke-width="1.8"/>
      `;case`proxy`:return`
        <rect x="19" y="21" width="26" height="22" rx="3.2" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M23.5 28h17M37.5 25l3 3-3 3" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M23.5 36h17M37.5 33l3 3-3 3" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`search`:return`
        <circle cx="29.8" cy="29.8" r="8.5" fill="${n}" stroke="${t}" stroke-width="1.9"/>
        <path d="M36 36l7.5 7.5" stroke="${t}" stroke-width="2.1" stroke-linecap="round"/>
      `;case`kv_store`:return`
        <path d="M32 22.5L22.5 40h19Z" fill="${n}" stroke="${t}" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="32" cy="22.5" r="3.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <circle cx="22.5" cy="40" r="3.2" fill="none" stroke="${t}" stroke-width="1.8"/>
        <circle cx="41.5" cy="40" r="3.2" fill="none" stroke="${t}" stroke-width="1.8"/>
      `;case`storage`:return`
        <rect x="18.5" y="20.5" width="27" height="23" rx="2.8" fill="none" stroke="${t}" stroke-width="1.8"/>
        <rect x="22" y="24" width="4.8" height="16" rx="1" fill="${n}" stroke="${t}" stroke-width="1.5"/>
        <rect x="29.6" y="24" width="4.8" height="16" rx="1" fill="${n}" stroke="${t}" stroke-width="1.5"/>
        <rect x="37.2" y="24" width="4.8" height="16" rx="1" fill="${n}" stroke="${t}" stroke-width="1.5"/>
      `;case`app`:return`
        <rect x="18.5" y="20.5" width="27" height="23" rx="3" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <path d="M18.5 26.5h27" stroke="${t}" stroke-width="1.6"/>
        <path d="M27.5 31.8l-3.5 3.4 3.5 3.4M36.5 31.8l3.5 3.4-3.5 3.4M33 30.8l-2 8.8"
              fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      `;case`cluster`:return`
        <rect x="21" y="21" width="12.5" height="12.5" rx="2.5" fill="${n}" stroke="${t}" stroke-width="1.8"/>
        <rect x="27" y="27" width="14" height="14" rx="2.5" fill="none" stroke="${t}" stroke-width="1.8"/>
        <path d="M30.5 32.5h7M30.5 36.2h4.5" stroke="${t}" stroke-width="1.7" stroke-linecap="round"/>
      `;default:return`
        <polygon points="32,19 43.5,25.5 32,32 20.5,25.5" fill="${n}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M20.5 25.5v13L32 45l11.5-6.5v-13M32 32v13" fill="none" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
      `}}function c(t){let n=[t.kind,t.color,t.dark?`1`:`0`,t.ringColor||``,t.severity||``,t.clusterCount||0].join(`|`),r=e.get(n);if(r)return r;let i=t.dark?o(t.color,`#0f172a`,.86):o(t.color,`#ffffff`,.92),a=t.dark?o(t.color,`#0f172a`,.42):o(t.color,`#ffffff`,.56),c=t.dark?o(t.color,`#ffffff`,.28):o(t.color,`#0f172a`,.06),l=t.dark?o(t.color,`#0f172a`,.68):o(t.color,`#ffffff`,.82),u=t.dark?`#0f172a`:`#ffffff`,d=t.ringColor?`<rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="${t.ringColor}" stroke-width="2.2" stroke-dasharray="${t.kind===`cluster`?`4.5 3`:`none`}" stroke-opacity="0.95"/>`:``,f=t.kind===`cluster`?`<rect x="11.5" y="4.5" width="45" height="45" rx="10.5" fill="${i}" stroke="${a}" stroke-width="1.4" stroke-dasharray="3.5 2.5"/>`:``,p=t.kind===`cluster`?`<rect x="7" y="10" width="47" height="47" rx="11" fill="${i}" stroke="${a}" stroke-width="1.6"/>`:`<rect x="7" y="7" width="50" height="50" rx="11.5" fill="${i}" stroke="${a}" stroke-width="1.6"/>`,m=t.kind===`cluster`&&t.clusterCount?t.clusterCount>99?`99+`:String(t.clusterCount):``,h=m?`<rect x="36" y="43" width="23" height="16" rx="8" fill="${t.color}" stroke="${u}" stroke-width="1.8"/>
       <text x="47.5" y="54.2" text-anchor="middle" font-size="9.8" font-weight="700" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" fill="#ffffff">${m}</text>`:``,g=t.severity===`critical`?`<circle cx="53.5" cy="10.5" r="7.5" fill="#ef4444" stroke="${u}" stroke-width="2"/>
         <text x="53.5" y="14" text-anchor="middle" font-size="10.5" font-weight="700" font-family="sans-serif" fill="#ffffff">!</text>`:t.severity===`warning`?`<circle cx="53.5" cy="10.5" r="6.8" fill="#f59e0b" stroke="${u}" stroke-width="2"/>
           <text x="53.5" y="13.8" text-anchor="middle" font-size="9.8" font-weight="700" font-family="sans-serif" fill="#ffffff">!</text>`:``,_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">${d}${f}${p}<g${t.kind===`cluster`?` transform="translate(-1.5, 1.5)"`:``}>${s(t.kind,c,l)}</g>${h}${g}</svg>`,v=`image://data:image/svg+xml;charset=utf-8,${encodeURIComponent(_)}`;return e.size>512&&e.clear(),e.set(n,v),v}function l(e,t,n){return c({kind:i(e),color:t,dark:n})}export{c as n,r,l as t};