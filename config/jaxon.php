<?php

$baseDir = dirname(__DIR__);

return [
    'app' => [
        'metadata' => [
            'cache' => [
                'enabled' => true,
                'dir' => "$baseDir/storage/dbadmin/attributes",
            ],
        ],
        // 'views' => [
        //     'dbadmin' => [
        //         'directory' => "$baseDir/templates",
        //         'extension' => '.php',
        //         'renderer' => 'jaxon',
        //     ],
        // ],
        'assets' => [
            'export' => true,
            'minify' => true,
            'uri' => '/dbadmin/app',
            'dir' => "$baseDir/public/dbadmin/app",
            // 'file' => 'dbadmin-0.16.0',
            'include' => [
                'dialog_code' => false,
            ],
        ],
        'dialogs' => [
            // The dialogs libraries are defined in the dbadmin/services/template.php file.
            'lib' => [
                'use' => ['bootstrap5', 'bulma', 'sweetalert', 'cute', 'notyf'],
            ],
        ],
        'upload' => [
            'enabled' => false,
        ],
    ],
    'lib' => [
        'core' => [
            'debug' => [
                'on' => false,
                'verbose' => false,
            ],
            // 'request' => [
            //     'uri' => '',
            // ],
            'prefix' => [
                'class' => '',
            ],
        ],
        'js' => [
            'lib' => [
                'uri' => '/jaxon/lib-5.2.5',
            ],
        ],
    ],
];
