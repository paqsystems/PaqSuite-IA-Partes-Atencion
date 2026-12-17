-- Contrato SP GEN-07 menú autorizado (SQL Server). Host Partes: alineado laravel-core (descriptionKey).

IF OBJECT_ID(N'dbo.pq_sp_user_menu', N'P') IS NOT NULL
    DROP PROCEDURE dbo.pq_sp_user_menu;
GO

CREATE PROCEDURE dbo.pq_sp_user_menu
    @UserId INT,
    @EmpresaId INT
AS
BEGIN
    SET NOCOUNT ON;
    -- Host implementa filtro AccesoTotal / atributos sobre pq_menus + permisos.
    SELECT
        m.id,
        m.parent_id AS parentId,
        m.codigo AS menuKey,
        COALESCE(NULLIF(LTRIM(RTRIM(m.label_key)), ''), CONCAT('menu.', m.codigo)) AS labelKey,
        m.titulo AS text,
        m.ruta AS routeName,
        m.orden AS [order],
        m.procedimiento,
        m.process_type AS processType,
        m.icon_name AS iconName,
        CASE WHEN COL_LENGTH('dbo.pq_menus', 'description_key') IS NOT NULL
            THEN NULLIF(LTRIM(RTRIM(m.description_key)), '')
            ELSE NULL END AS descriptionKey,
        CASE WHEN COL_LENGTH('dbo.pq_menus', 'descripcion') IS NOT NULL
            THEN NULLIF(LTRIM(RTRIM(m.descripcion)), '')
            ELSE NULL END AS descriptionText
    FROM dbo.pq_menus m WITH (NOLOCK)
    WHERE m.activo = 1 AND m.enabled = 1
    ORDER BY m.orden, m.id;
END;
GO