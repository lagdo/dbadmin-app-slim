    <script src="https://use.fontawesome.com/releases/v6.3.0/js/all.js" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/jquery@3.5.0/dist/jquery.min.js"></script>
    <script src="https://cdn.jsdelivr.net/gh/jaxon-php/jaxon-js@5.0.0/dist/libs/cute-alert/cute-alert.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/notyf@3/notyf.min.js"></script>
<?php if ($this->queryEditor === 'ace'): ?>
    <script src="https://cdn.jsdelivr.net/npm/ace-builds@1.44.0/src-noconflict/ace.js" type="text/javascript" charset="utf-8"></script>
    <script src="https://cdn.jsdelivr.net/npm/ace-builds@1.44.0/src-noconflict/ext-language_tools.js" type="text/javascript" charset="utf-8"></script>
    <script src="https://cdn.jsdelivr.net/npm/ace-builds@1.44.0/src-noconflict/mode-sql.js" type="text/javascript" charset="utf-8"></script>
    <script src="https://cdn.jsdelivr.net/npm/ace-builds@1.44.0/src-noconflict/mode-pgsql.js" type="text/javascript" charset="utf-8"></script>
    <script src="https://cdn.jsdelivr.net/npm/ace-builds@1.44.0/src-noconflict/mode-mysql.js" type="text/javascript" charset="utf-8"></script>
<?php endif ?>

    <?= $this->htmlFooter ?>

    <script src="/dbadmin/lib/dbadmin-0.16.0.min.js"></script>
<?php if ($this->queryEditor !== ''): ?>
    <script src="/dbadmin/lib/<?= $this->queryEditor ?>.min.js"></script>
<?php endif ?>
    <script src="/jaxon/dialogs.js"></script>
    <script type="javascript">
        jaxon.dom.ready(() => jaxon.dialog.config({
            "labels":{
                "confirm":{
                    "yes":"Yes",
                    "no":"No"
                }
            },
            "defaults":{
                "modal":"bulma",
                "toast":"notyf",
                "alert":"cute",
                "confirm":"cute"
            }
        }));
    </script>
