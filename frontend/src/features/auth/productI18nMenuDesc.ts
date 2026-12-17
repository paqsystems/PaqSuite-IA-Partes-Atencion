/** Códigos con `description_key` en seed O2 (humo + tests). */
export const PARTES_MENU_DESC_CODIGOS = [
  'partes_dashboard',
  'partes_asistentes',
  'partes_clientes',
  'partes_tipos_cliente',
  'partes_tipos_tarea',
  'partes_cliente_tipo_tarea',
  'partes_carga_diaria',
  'partes_proceso_masivo',
  'partes_carga_paquetes',
  'partes_consulta_detallada',
  'partes_informe_paquete_horas',
  'admin_usuarios',
  'admin_roles',
  'admin_permisos',
  'admin_empresas',
  'parametros_auth',
  'parametros_partes',
  'partes_disenador_emisiones',
  'tareas_programadas',
] as const

export const menuDescEs: Record<string, string> = {
  'menu.desc.partes_dashboard':
    'Horas de atención registradas por cliente, asistente y tipo de tarea en el período.',
  'menu.desc.partes_asistentes': 'Personas que registran partes de atención.',
  'menu.desc.partes_clientes':
    'Maestro de clientes atendidos, con su tipo, acceso de usuario y vínculo con el ERP.',
  'menu.desc.partes_tipos_cliente': 'Clasificación comercial de los clientes.',
  'menu.desc.partes_tipos_tarea': 'Tipos de tarea disponibles para la carga de partes.',
  'menu.desc.partes_cliente_tipo_tarea':
    'Tipos de tarea no genéricos habilitados para cada cliente.',
  'menu.desc.partes_carga_diaria':
    'Registrá las tareas de atención del día, importalas desde Excel o dictalas con la captura inteligente.',
  'menu.desc.partes_proceso_masivo':
    'Seleccioná partes y aplicá cambios en lote: cerrar, reabrir, cambiar tipo, asistente o fecha.',
  'menu.desc.partes_carga_paquetes': 'Registrá las compras de paquetes de horas de cada cliente.',
  'menu.desc.partes_consulta_detallada':
    'Analizá las horas por cliente, tipo de tarea y período. Cambiá entre grilla y tabla dinámica sin perder los filtros.',
  'menu.desc.partes_informe_paquete_horas':
    'Saldo de horas compradas y consumidas por cliente.',
  'menu.desc.admin_usuarios': 'Usuarios con acceso a la aplicación.',
  'menu.desc.admin_roles': 'Agrupan permisos sobre el menú y sus atributos.',
  'menu.desc.admin_permisos': 'Asignación de roles a usuarios.',
  'menu.desc.admin_empresas':
    'Instalación de una sola empresa: no se permite alta ni baja, solo edición de nombre, estado y apariencia.',
  'menu.desc.parametros_auth': 'Parámetros de autenticación y sesión de la instalación.',
  'menu.desc.parametros_partes': 'Parámetros operativos del módulo Partes.',
  'menu.desc.partes_disenador_emisiones':
    'Diseñá los informes que se emiten desde cada proceso.',
  'menu.desc.tareas_programadas':
    'Monitoreá las automatizaciones, su última ejecución y liberá procesos colgados.',
}

export const menuDescEn: Record<string, string> = {
  'menu.desc.partes_dashboard':
    'Support hours recorded by client, assistant, and task type for the period.',
  'menu.desc.partes_asistentes': 'People who log service time entries.',
  'menu.desc.partes_clientes':
    'Master list of serviced clients with type, user access, and ERP link.',
  'menu.desc.partes_tipos_cliente': 'Commercial classification of clients.',
  'menu.desc.partes_tipos_tarea': 'Task types available for time entry.',
  'menu.desc.partes_cliente_tipo_tarea': 'Non-generic task types enabled per client.',
  'menu.desc.partes_carga_diaria':
    'Log daily support tasks, import from Excel, or dictate with smart capture.',
  'menu.desc.partes_proceso_masivo':
    'Select entries and apply batch changes: close, reopen, change type, assistant, or date.',
  'menu.desc.partes_carga_paquetes': 'Record hour package purchases per client.',
  'menu.desc.partes_consulta_detallada':
    'Analyze hours by client, task type, and period. Switch grid and pivot without losing filters.',
  'menu.desc.partes_informe_paquete_horas': 'Purchased vs consumed hours balance per client.',
  'menu.desc.admin_usuarios': 'Users with access to the application.',
  'menu.desc.admin_roles': 'Group menu permissions and attributes.',
  'menu.desc.admin_permisos': 'Assign roles to users.',
  'menu.desc.admin_empresas':
    'Single-company installation: edit name, status, and appearance only.',
  'menu.desc.parametros_auth': 'Authentication and session parameters for the installation.',
  'menu.desc.parametros_partes': 'Operational parameters for the Partes module.',
  'menu.desc.partes_disenador_emisiones': 'Design reports emitted from each process.',
  'menu.desc.tareas_programadas':
    'Monitor scheduled jobs, last run, and release stuck processes.',
}

export const menuDescPt: Record<string, string> = {
  'menu.desc.partes_dashboard':
    'Horas de atendimento registradas por cliente, assistente e tipo de tarefa no período.',
  'menu.desc.partes_asistentes': 'Pessoas que registram partes de atendimento.',
  'menu.desc.partes_clientes':
    'Cadastro de clientes atendidos, tipo, acesso de usuário e vínculo com o ERP.',
  'menu.desc.partes_tipos_cliente': 'Classificação comercial dos clientes.',
  'menu.desc.partes_tipos_tarea': 'Tipos de tarefa disponíveis para o registo de partes.',
  'menu.desc.partes_cliente_tipo_tarea': 'Tipos de tarefa não genéricos habilitados por cliente.',
  'menu.desc.partes_carga_diaria':
    'Registe tarefas do dia, importe do Excel ou dite com captura inteligente.',
  'menu.desc.partes_proceso_masivo':
    'Selecione partes e aplique alterações em lote: fechar, reabrir, tipo, assistente ou data.',
  'menu.desc.partes_carga_paquetes': 'Registe compras de pacotes de horas por cliente.',
  'menu.desc.partes_consulta_detallada':
    'Analise horas por cliente, tipo e período. Alterne grelha e pivot sem perder filtros.',
  'menu.desc.partes_informe_paquete_horas': 'Saldo de horas compradas e consumidas por cliente.',
  'menu.desc.admin_usuarios': 'Utilizadores com acesso à aplicação.',
  'menu.desc.admin_roles': 'Agrupam permissões do menu e atributos.',
  'menu.desc.admin_permisos': 'Atribuição de funções aos utilizadores.',
  'menu.desc.admin_empresas':
    'Instalação monoempresa: apenas edição de nome, estado e aparência.',
  'menu.desc.parametros_auth': 'Parâmetros de autenticação e sessão da instalação.',
  'menu.desc.parametros_partes': 'Parâmetros operacionais do módulo Partes.',
  'menu.desc.partes_disenador_emisiones': 'Desenhe relatórios emitidos por cada processo.',
  'menu.desc.tareas_programadas':
    'Monitorize automatizações, última execução e libere processos bloqueados.',
}

export const menuDescFr: Record<string, string> = {
  'menu.desc.partes_dashboard':
    'Heures d’intervention par client, assistant et type de tâche sur la période.',
  'menu.desc.partes_asistentes': 'Personnes qui saisissent les fiches d’intervention.',
  'menu.desc.partes_clientes':
    'Référentiel clients avec type, accès utilisateur et lien ERP.',
  'menu.desc.partes_tipos_cliente': 'Classification commerciale des clients.',
  'menu.desc.partes_tipos_tarea': 'Types de tâche disponibles pour la saisie.',
  'menu.desc.partes_cliente_tipo_tarea': 'Types de tâche spécifiques activés par client.',
  'menu.desc.partes_carga_diaria':
    'Saisissez les tâches du jour, importez depuis Excel ou dictez avec la capture intelligente.',
  'menu.desc.partes_proceso_masivo':
    'Sélectionnez des fiches et appliquez des changements en lot : clôturer, rouvrir, type, assistant ou date.',
  'menu.desc.partes_carga_paquetes': 'Enregistrez les achats de forfaits d’heures par client.',
  'menu.desc.partes_consulta_detallada':
    'Analysez les heures par client, type et période. Basculez grille et pivot sans perdre les filtres.',
  'menu.desc.partes_informe_paquete_horas': 'Solde heures achetées et consommées par client.',
  'menu.desc.admin_usuarios': 'Utilisateurs ayant accès à l’application.',
  'menu.desc.admin_roles': 'Regroupent les permissions du menu et les attributs.',
  'menu.desc.admin_permisos': 'Attribution des rôles aux utilisateurs.',
  'menu.desc.admin_empresas':
    'Installation mono-entreprise : édition du nom, statut et apparence uniquement.',
  'menu.desc.parametros_auth': 'Paramètres d’authentification et de session.',
  'menu.desc.parametros_partes': 'Paramètres opérationnels du module Partes.',
  'menu.desc.partes_disenador_emisiones': 'Concevez les rapports émis depuis chaque processus.',
  'menu.desc.tareas_programadas':
    'Surveillez les automatismes, la dernière exécution et libérez les processus bloqués.',
}

export const menuDescIt: Record<string, string> = {
  'menu.desc.partes_dashboard':
    'Ore di intervento per cliente, assistente e tipo attività nel periodo.',
  'menu.desc.partes_asistentes': 'Persone che registrano i rapporti di intervento.',
  'menu.desc.partes_clientes':
    'Anagrafica clienti assistiti con tipo, accesso utente e collegamento ERP.',
  'menu.desc.partes_tipos_cliente': 'Classificazione commerciale dei clienti.',
  'menu.desc.partes_tipos_tarea': 'Tipi di attività disponibili per la registrazione.',
  'menu.desc.partes_cliente_tipo_tarea': 'Tipi di attività non generici abilitati per cliente.',
  'menu.desc.partes_carga_diaria':
    'Registra le attività del giorno, importa da Excel o detta con smart capture.',
  'menu.desc.partes_proceso_masivo':
    'Seleziona interventi e applica modifiche in batch: chiudi, riapri, tipo, assistente o data.',
  'menu.desc.partes_carga_paquetes': 'Registra gli acquisti di pacchetti ore per cliente.',
  'menu.desc.partes_consulta_detallada':
    'Analizza ore per cliente, tipo e periodo. Passa da griglia a pivot senza perdere i filtri.',
  'menu.desc.partes_informe_paquete_horas': 'Saldo ore acquistate e consumate per cliente.',
  'menu.desc.admin_usuarios': 'Utenti con accesso all’applicazione.',
  'menu.desc.admin_roles': 'Raggruppano permessi sul menu e attributi.',
  'menu.desc.admin_permisos': 'Assegnazione ruoli agli utenti.',
  'menu.desc.admin_empresas':
    'Installazione mono-azienda: solo modifica nome, stato e aspetto.',
  'menu.desc.parametros_auth': 'Parametri di autenticazione e sessione dell’installazione.',
  'menu.desc.parametros_partes': 'Parametri operativi del modulo Partes.',
  'menu.desc.partes_disenador_emisiones': 'Progetta i report emessi da ogni processo.',
  'menu.desc.tareas_programadas':
    'Monitora automazioni, ultima esecuzione e rilascia processi bloccati.',
}