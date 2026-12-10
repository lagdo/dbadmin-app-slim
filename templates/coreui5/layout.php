<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
    <meta name="description" content="Jaxon DbAdmin">
    <meta name="author" content="Thierry Feuzeu">
    <title>Jaxon DbAdmin &mdash; <?= $this->pageTitle ?></title>

    <?php $this->include('layout::header', [
        'htmlHeader' => $this->htmlHeader,
        'queryEditor' => $this->queryEditor,
    ]) ?>

    <link href="https://cdn.jsdelivr.net/npm/@coreui/coreui@5.9.0/dist/css/coreui.min.css" rel="stylesheet" integrity="sha384-9DZ6o3pJWcTwBR8W196XizUEf2kNMD35tkeyWqOB0yzml+nZrEe/13PMCpAIrT4r" crossorigin="anonymous">
    <style>
      html {
        font-size: 14px;
      }
      .bootbox .modal-dialog {
        max-width: 700px;
      }
    </style>
  </head>
  <body>
    <div style="padding-top: 5px;">
      <main>
        <?= $this->pageContent ?>
      </main>
    </div>

    <?php $this->include('layout::footer', [
        'htmlFooter' => $this->htmlFooter,
        'queryEditor' => $this->queryEditor,
    ]) ?>
  </body>
</html>
