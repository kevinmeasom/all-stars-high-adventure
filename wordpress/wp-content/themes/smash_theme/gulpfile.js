const { src, dest, series, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
 
function compileSass() {
    return src('sass/*.scss') // Source directory for Sass files
        .pipe(sass({
            outputStyle: 'expanded',
            silenceDeprecations: ['import', 'global-builtin', 'mixed-decls'],
            quietDeps: true
        }).on('error', sass.logError)) // Compile Sass
        .pipe(dest('./')); // Output directory for CSS files
}
 
function watchFiles() {
    // Watch Sass files for changes and trigger compileSass task
    watch('sass/**/*.scss', compileSass);
    watch('smash/**/*.scss', compileSass);
}
 
exports.default = series(compileSass, watchFiles);